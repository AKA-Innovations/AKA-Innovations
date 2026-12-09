"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, MapPin, Send } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

export function ContactClient() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const initialSubject = searchParams.get("subject") || "General Inquiry";

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: initialSubject,
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        // Show loading toast
        const loadingToast = toast.loading("Sending message...");

        try {
            const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
            const payload = {
                ...formData,
                utmSource: params?.get("utm_source") || undefined,
                utmMedium: params?.get("utm_medium") || undefined,
                utmCampaign: params?.get("utm_campaign") || undefined,
                referrer: typeof document !== "undefined" ? document.referrer : undefined,
                landingPage: typeof window !== "undefined" ? window.location.pathname : undefined,
            };

            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                setStatus("success");
                toast.success("Message sent successfully!", { id: loadingToast });
                setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    phone: "",
                    subject: "General Inquiry",
                    message: "",
                });
            } else {
                setStatus("error");
                toast.error("Failed to send message. Please try again.", { id: loadingToast });
            }
        } catch (error) {
            console.error(error);
            setStatus("error");
            toast.error("An error occurred. Please try again later.", { id: loadingToast });
        }
    };
    return (
        <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-24 pb-16 sm:py-16 px-4">
            {/* Back Button */}
            <motion.button
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                onClick={() => router.back()}
                aria-label="Go back"
                className="absolute top-4 left-4 md:top-10 md:left-10 z-50 p-2.5 sm:p-3 bg-white/30 dark:bg-slate-900/50 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-full shadow-lg text-gray-900 dark:text-white hover:bg-white/40 dark:hover:bg-slate-800/40 transition-colors"
            >
                <ArrowLeft size={20} />
            </motion.button>
            {/* Animated Background Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40 dark:opacity-35">
                {/* Top Left Purple Orb */}
                <motion.div
                    animate={{
                        x: [0, -70, 0],
                        y: [0, 70, 0],
                        scale: [1, 1, 1],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-[15%] left-[15%] w-[150px] h-[150px] rounded-full bg-gradient-to-br from-[#5F9FFF] from-0% via-[#7E69FF] via-42% to-[#FE3D41] to-100%"
                />

                {/* Top Right Cyan/Green Orb */}
                <motion.div
                    animate={{
                        x: [0, 50, 0],
                        y: [0, -40, 0],
                        scale: [1, 1, 1],
                    }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                    className="absolute top-[10%] right-[0%] w-[300px] h-[300px] rounded-full bg-gradient-to-bl from-[#98FFCE] from-0% via-[#838FFF] via-70% to-[#60B2FF] to-100%"
                />

                {/* Bottom Left Blue Orb */}
                <motion.div
                    animate={{
                        x: [0, -50, 0],
                        y: [0, -60, 0],
                        scale: [1, 1, 1],
                    }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                    className="absolute bottom-[0%] left-[5%] w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-[#98FFCE] from-0% via-[#5F9FFF] via-25% via-[#8571FF] via-75% to-[#3F2FA5] to-100%"
                />

                {/* Bottom Right Purple/Pink Orb */}
                <motion.div
                    animate={{
                        x: [0, 40, 0],
                        y: [0, 50, 0],
                        scale: [1, 1, 1],
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5,
                    }}
                    className="absolute bottom-[5%] right-[15%] w-[150px] h-[150px] rounded-full bg-gradient-to-br from-[#FF3BDE] from-0% via-[#7E69FF] via-41% via-[#828FF1] via-59% to-[#8DFFC9] to-100%"
                />
            </div>

            {/* Main Container */}
            <div className="relative z-10 w-full max-w-6xl flex flex-col items-center">
                {/* Page Header */}
                <div className="text-center mb-10 sm:mb-12 px-2">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-3">
                        Contact AKA Innovations
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
                        Request a School ERP walkthrough or discuss a custom software project directly with an engineer. Typically responds within 1 business day.
                    </p>
                </div>

                {/* Glass Card with Strong Border */}
                <div className="w-full bg-white/10 dark:bg-slate-900/40 backdrop-blur-md rounded-[2.5rem] shadow-2xl border-2 border-white/60 dark:border-white/10 overflow-hidden flex flex-col lg:flex-row">
                    {/* Left Side: Contact Info */}
                    <div className="w-full lg:w-[38%] relative p-10 md:p-12 flex flex-col justify-between overflow-hidden backdrop-blur-md">
                        {/* Pink/Purple Gradient Glow behind heading */}
                        <div className="absolute top-[15%] left-[10%] w-[250px] h-[150px] bg-gradient-to-br from-pink-400 via-purple-400 to-transparent blur-[60px] opacity-60 pointer-events-none" />

                        {/* Purple gradient at bottom */}
                        <div className="absolute bottom-[10%] left-[20%] w-[280px] h-[280px] bg-gradient-to-t from-purple-400 via-blue-400 to-transparent blur-[80px] opacity-50 pointer-events-none" />

                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12">
                                Contact Information
                            </h2>

                            <div className="space-y-8">
                                <div className="flex items-center space-x-4">
                                    <div className="mt-1 bg-gray-900 p-1.5 rounded">
                                        <Mail className="w-5 h-5 text-white" />
                                    </div>
                                    <a
                                        href="mailto:admin@akainnovations.com"
                                        className="text-base text-gray-900 dark:text-white font-semibold hover:underline"
                                    >
                                        admin@akainnovations.com
                                    </a>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="mt-1 bg-gray-900 p-1.5 rounded">
                                        <MapPin className="w-5 h-5 text-white" />
                                    </div>
                                    <span className="text-gray-800 dark:text-gray-300 leading-relaxed text-sm max-w-[250px]">
                                        Lucknow, Uttar Pradesh, India
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Social Icons at Bottom */}
                        <div className="relative z-10 justify-center mt-16 flex space-x-4">
                            <a
                                href="https://www.instagram.com/akainnovations"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="p-2.5 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white rounded-md hover:scale-110 transition-transform"
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>
                            <a
                                href="https://in.linkedin.com/in/akainnovations"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="p-2.5 bg-[#0077B5] text-white rounded-md hover:scale-110 transition-transform"
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="w-full lg:w-[62%] p-10 md:p-12 relative  ">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Name Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="relative">
                                    <label className="text-sm font-medium text-gray-900 dark:text-gray-200 block mb-3">
                                        First Name
                                    </label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-transparent border-b-2 border-gray-400 dark:border-gray-600 focus:border-gray-900 dark:focus:border-white outline-none pb-2 text-gray-900 dark:text-white transition-colors"
                                    />
                                </div>
                                <div className="relative">
                                    <label className="text-sm font-medium text-gray-900 dark:text-gray-200 block mb-3">
                                        Last Name
                                    </label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-transparent border-b-2 border-gray-400 dark:border-gray-600 focus:border-gray-900 dark:focus:border-white outline-none pb-2 text-gray-900 dark:text-white transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Contact Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="relative">
                                    <label className="text-sm font-medium text-gray-900 dark:text-gray-200 block mb-3">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-transparent border-b-2 border-gray-400 dark:border-gray-600 focus:border-gray-900 dark:focus:border-white outline-none pb-2 text-gray-900 dark:text-white transition-colors"
                                    />
                                </div>
                                <div className="relative">
                                    <label className="text-sm font-medium text-gray-900 dark:text-gray-200 block mb-3">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b-2 border-gray-400 dark:border-gray-600 focus:border-gray-900 dark:focus:border-white outline-none pb-2 text-gray-900 dark:text-white transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Subject Selection */}
                            <div>
                                <label className="text-sm font-bold text-gray-900 dark:text-white block mb-4">
                                    Select Subject?
                                </label>
                                <div className="flex flex-wrap gap-6">
                                    {[
                                        "School ERP Demo",
                                        "Custom Software Project",
                                        "Farm Mitra",
                                        "Health Connect",
                                        "General Inquiry",
                                    ].map((subject) => (
                                        <label
                                            key={subject}
                                            className="flex items-center cursor-pointer space-x-2.5 group"
                                        >
                                            <div className="relative w-4 h-4 rounded-full border-2 border-gray-900 dark:border-white flex items-center justify-center">
                                                <input
                                                    type="radio"
                                                    name="subject"
                                                    value={subject}
                                                    checked={formData.subject === subject}
                                                    onChange={handleChange}
                                                    className="peer w-full h-full opacity-0 absolute cursor-pointer"
                                                />
                                                <div className="w-2 h-2 bg-gray-900 dark:bg-white rounded-full opacity-0 peer-checked:opacity-100 transition-opacity" />
                                            </div>
                                            <span className="text-sm text-gray-900 dark:text-gray-200 font-medium">
                                                {subject}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Message */}
                            <div className="relative">
                                <label className="text-sm font-medium text-gray-900 dark:text-gray-200 block mb-3">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    rows={1}
                                    placeholder="Write your message.."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-transparent border-b-2 border-gray-400 dark:border-gray-600 focus:border-gray-900 dark:focus:border-white outline-none pb-2 text-gray-900 dark:text-white placeholder:text-gray-500 transition-colors resize-none"
                                />
                            </div>

                            {/* Footer Action */}
                            <div className="flex items-center justify-end pt-6 relative">
                                {/* Paper Plane Trail */}
                                {/* <div className="absolute right-[32%] bottom-[-5%] pointer-events-none hidden lg:block">
                                    <svg
                                        width="200"
                                        height="80"
                                        viewBox="0 0 200 80"
                                        fill="none"
                                        className=""
                                    >
                                        <path
                                            d="M 10 60 Q 60 20 120 50 Q 150 65 180 55"
                                            stroke="#7D818D"
                                            strokeWidth="1.5"
                                            strokeDasharray="4 4"
                                            fill="none"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </div> */}

                                {/* Paper Plane Icon */}
                                {/* <div className="absolute right-[32%] bottom-[5%] pointer-events-none hidden lg:block text-gray-500">
                  <Send
                    size={32}
                    className="rotate-[45deg]"
                    strokeWidth={1.5}
                  />
                </div> */}

                                <div className="flex flex-wrap items-center gap-4">
                                    <WhatsAppButton variant="inline" />
                                    <button
                                        type="submit"
                                        disabled={status === "loading"}
                                        className="bg-gray-300 hover:bg-gray-400 text-gray-900 font-semibold py-3.5 px-10 rounded-lg transition-all active:scale-95 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {status === "loading" ? "Sending..." : "Send Message"}
                                    </button>
                                </div>
                            </div>

                            {/* Post-submission expectations */}
                            <div className="pt-4 border-t border-gray-200 dark:border-gray-700/60">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                                    What happens next
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-gray-600 dark:text-gray-300">
                                    <div className="flex items-start gap-1.5">
                                        <span className="font-bold text-gray-900 dark:text-white">1.</span>
                                        <span>An engineer reviews your scope &amp; product context.</span>
                                    </div>
                                    <div className="flex items-start gap-1.5">
                                        <span className="font-bold text-gray-900 dark:text-white">2.</span>
                                        <span>Direct email reply within 1 business day.</span>
                                    </div>
                                    <div className="flex items-start gap-1.5">
                                        <span className="font-bold text-gray-900 dark:text-white">3.</span>
                                        <span>Optional 20-min technical walkthrough or demo.</span>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
