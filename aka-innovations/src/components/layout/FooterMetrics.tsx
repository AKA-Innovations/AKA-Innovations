"use client";

import React, { useState, useEffect } from "react";
import { Users, Eye } from "lucide-react";
import { usePathname } from "next/navigation";

export function FooterMetrics() {
    const pathname = usePathname();
    const [liveUsers, setLiveUsers] = useState<number | null>(null);
    const [totalVisits, setTotalVisits] = useState<number | null>(null);

    useEffect(() => {
        // Never track or fetch footer metrics on admin routes
        if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api")) {
            return;
        }

        // Persistent visitor identifier (prevents page refreshes from generating new sessions)
        let sessionId: string | null = null;
        try {
            sessionId = localStorage.getItem("aka_visitor_id");
            if (!sessionId) {
                sessionId = "v_" + Math.random().toString(36).substring(2) + Date.now().toString(36);
                localStorage.setItem("aka_visitor_id", sessionId);
            }
        } catch {
            sessionId = "v_fallback";
        }

        const fetchMetrics = async () => {
            try {
                const res = await fetch("/api/metrics", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ sessionId }),
                });
                if (res.ok) {
                    const data = await res.json();
                    setLiveUsers(data.liveUsers);
                    setTotalVisits(data.totalVisits);
                }
            } catch (error) {
                console.error("Failed to fetch metrics", error);
            }
        };

        // Initial fetch
        fetchMetrics();

        // Heartbeat poll every 15s to keep live concurrent user count updated
        const interval = setInterval(fetchMetrics, 15000);

        return () => clearInterval(interval);
    }, [pathname]);

    // Do not show footer metrics in admin
    if (pathname?.startsWith("/admin")) {
        return null;
    }

    if (totalVisits === null) {
        return null;
    }

    return (
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 py-6 border-t border-gray-200 dark:border-gray-800 mt-8">
            {/* Live Users Metric */}
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </div>
                <div className="flex items-center gap-1.5 font-medium">
                    <Users className="w-4 h-4" />
                    <span className="tabular-nums">{liveUsers}</span>
                    <span className="text-sm">Live Now</span>
                </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden md:block h-4 w-px bg-gray-300 dark:bg-gray-700"></div>

            {/* Total Visits Metric */}
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 font-medium">
                <Eye className="w-4 h-4" />
                <span className="tabular-nums">
                    {totalVisits.toLocaleString()}
                </span>
                <span className="text-sm">Total Visits</span>
            </div>
        </div>
    );
}
