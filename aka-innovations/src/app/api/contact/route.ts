import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { createLead } from '@/lib/crm';
import { trackEvent } from '@/lib/analytics';
import { rateLimit } from '@/lib/rate-limit';

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    // Rate limiting: max 5 submissions per minute per IP
    const limited = rateLimit(`contact:${ip}`, { limit: 5, windowMs: 60_000 });
    if (!limited.ok) {
      return NextResponse.json(
        { error: `Too many submissions. Please try again in ${limited.retryAfterSec}s.` },
        { status: 429 }
      );
    }

    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      subject,
      budget,
      projectType,
      message,
      utmSource,
      utmMedium,
      utmCampaign,
      referrer,
      landingPage,
    } = body;

    const fullName = `${firstName || ''} ${lastName || ''}`.trim() || body.name || 'Anonymous';

    // Validate required fields
    if (!email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields: email and message are required.' },
        { status: 400 }
      );
    }

    // 1. Create Lead in PostgreSQL CRM + automatically logs CREATED activity
    let lead;
    try {
      lead = await createLead({
        name: fullName,
        email: email.toLowerCase().trim(),
        phone: phone || null,
        company: company || null,
        service: subject || 'General Inquiry',
        budget: budget || null,
        projectType: projectType || null,
        message: message,
        preferredContact: 'Email',
        source: referrer ? 'referral' : 'website',
        utmSource: utmSource || null,
        utmMedium: utmMedium || null,
        utmCampaign: utmCampaign || null,
      });
    } catch (dbErr) {
      console.error('[CRM:createLead error]', dbErr);
    }

    // 2. Track Analytics event
    await trackEvent({
      type: 'contact_submission',
      path: '/contact',
      referrer: referrer ?? undefined,
      landingPage: landingPage ?? undefined,
      utmSource: utmSource ?? undefined,
      utmMedium: utmMedium ?? undefined,
      utmCampaign: utmCampaign ?? undefined,
      metadata: { leadId: lead?.id, name: fullName, service: subject },
    });

    // 3. Dispatch Email Notification if SMTP configured
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
          tls: {
            rejectUnauthorized: false,
          },
        });

        const adminLeadUrl = lead
          ? `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/admin/leads/${lead.id}`
          : '';

        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: process.env.CONTACT_EMAIL || 'admin@akainnovations.com',
          subject: `New Inquiry / Lead: ${subject || 'General Inquiry'} - ${fullName}`,
          text: `
Name: ${fullName}
Email: ${email}
Phone: ${phone || 'Not provided'}
Subject: ${subject || 'General Inquiry'}
Message:
${message}

${lead ? `View in CRM: ${adminLeadUrl}` : ''}
          `,
          html: `
            <h3>New Contact / Lead Submission</h3>
            <p><strong>Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p><strong>Subject:</strong> ${subject || 'General Inquiry'}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
            ${
              lead
                ? `<br><p><a href="${adminLeadUrl}" style="background:#4f46e5;color:white;padding:8px 16px;text-decoration:none;border-radius:4px;">Open in CRM Dashboard</a></p>`
                : ''
            }
          `,
        });
      } catch (mailErr) {
        console.error('[Nodemailer error]', mailErr);
      }
    }

    return NextResponse.json(
      { message: 'Inquiry received successfully', leadId: lead?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error handling contact submission:', error);
    return NextResponse.json(
      { error: 'Failed to process inquiry' },
      { status: 500 }
    );
  }
}
