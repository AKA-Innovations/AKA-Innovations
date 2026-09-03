import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

try {
  process.loadEnvFile();
} catch {
  // prisma db seed already injects env vars
}

const db = new PrismaClient();

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function main() {
  // -------------------------------------------------------------------------
  // Admin user
  // -------------------------------------------------------------------------
  const email = (process.env.ADMIN_EMAIL ?? "admin@akainnovations.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "Admin123!";

  const admin = await db.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "AKA Innovations Admin",
      role: "ADMIN",
      passwordHash: await bcrypt.hash(password, 12),
    },
  });
  console.log(`✔ Admin user verified: ${admin.email}`);

  // -------------------------------------------------------------------------
  // Project / Solution Categories
  // -------------------------------------------------------------------------
  const categories = [
    "School ERP & AI",
    "Enterprise Software",
    "Digital Engineering",
    "Product Health & Audits",
  ];
  for (const [i, name] of categories.entries()) {
    const slug = slugify(name);
    await db.projectCategory.upsert({
      where: { slug },
      update: { order: i },
      create: { name, slug, order: i },
    });
  }
  console.log(`✔ ${categories.length} Solution Categories verified`);

  // -------------------------------------------------------------------------
  // Site settings
  // -------------------------------------------------------------------------
  await db.siteSetting.upsert({
    where: { key: "general" },
    update: {},
    create: {
      key: "general",
      value: {
        siteName: "AKA Innovations",
        tagline: "Digital Engineering & Agentic AI School ERP",
        siteUrl: "https://www.akainnovations.com",
      },
    },
  });

  await db.siteSetting.upsert({
    where: { key: "contact" },
    update: {},
    create: {
      key: "contact",
      value: {
        email: "admin@akainnovations.com",
        phone: "+91 80 1234 5678",
        location: "Bengaluru, Karnataka, India",
      },
    },
  });
  console.log(`✔ Site Settings initialized`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
