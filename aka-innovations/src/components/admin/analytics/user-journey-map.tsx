"use client";

import React, { useState } from "react";
import {
  Compass,
  ArrowRight,
  TrendingUp,
  Globe,
  Filter,
  Eye,
  Layers,
} from "lucide-react";
import type { UserJourneyData, JourneyNode, JourneyLink } from "@/lib/analytics/report";

// Geometric coordinate layout for all 21 site pages (SVG coordinates: viewBox 0 0 1440 760)
const ALL_NODE_COORDINATES: Record<
  string,
  { x: number; y: number; color: string; labelColor: string; category: string }
> = {
  // Column 1: Entry & Core Hubs (x: 100)
  home: { x: 100, y: 340, color: "#3b82f6", labelColor: "text-blue-400", category: "core" },
  industries: { x: 100, y: 500, color: "#60a5fa", labelColor: "text-blue-300", category: "core" },

  // Column 2: School ERP Ecosystem (x: 410)
  "school-erp": { x: 410, y: 70, color: "#3b82f6", labelColor: "text-blue-400", category: "school_erp" },
  "agentic-school-erp": { x: 410, y: 155, color: "#2563eb", labelColor: "text-blue-300", category: "school_erp" },
  "attendance-management": { x: 410, y: 240, color: "#1d4ed8", labelColor: "text-blue-400", category: "school_erp" },
  "examination-management": { x: 410, y: 325, color: "#4338ca", labelColor: "text-indigo-400", category: "school_erp" },
  "school-fee-management": { x: 410, y: 410, color: "#4f46e5", labelColor: "text-indigo-300", category: "school_erp" },
  "parent-app": { x: 410, y: 495, color: "#6366f1", labelColor: "text-indigo-400", category: "school_erp" },
  "principal-dashboard": { x: 410, y: 580, color: "#38bdf8", labelColor: "text-sky-300", category: "school_erp" },
  "school-india": { x: 410, y: 665, color: "#0284c7", labelColor: "text-sky-400", category: "school_erp" },

  // Column 3: Engineering Services & Products (x: 740)
  services: { x: 740, y: 160, color: "#0ea5e9", labelColor: "text-sky-400", category: "services" },
  "healthcare-dev": { x: 740, y: 290, color: "#06b6d4", labelColor: "text-cyan-400", category: "services" },
  products: { x: 740, y: 440, color: "#6366f1", labelColor: "text-indigo-400", category: "services" },
  producthealth: { x: 740, y: 580, color: "#0284c7", labelColor: "text-sky-300", category: "services" },

  // Column 4: Guides, Comparisons & Blog (x: 1070)
  blog: { x: 1070, y: 100, color: "#a855f7", labelColor: "text-purple-400", category: "resources" },
  "compare-manual": { x: 1070, y: 200, color: "#c084fc", labelColor: "text-purple-300", category: "resources" },
  "compare-traditional": { x: 1070, y: 300, color: "#9333ea", labelColor: "text-purple-400", category: "resources" },
  "guide-what-is": { x: 1070, y: 420, color: "#8b5cf6", labelColor: "text-violet-400", category: "resources" },
  "guide-ai-changes": { x: 1070, y: 520, color: "#7c3aed", labelColor: "text-violet-300", category: "resources" },
  "guide-choose": { x: 1070, y: 620, color: "#6d28d9", labelColor: "text-violet-400", category: "resources" },

  // Column 5: Conversion (x: 1350)
  contact: { x: 1350, y: 380, color: "#10b981", labelColor: "text-emerald-400", category: "conversion" },
};

type FilterCategory = "all" | "school_erp" | "services" | "resources" | "active";

export function UserJourneyMap({ data }: { data: UserJourneyData }) {
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [hoveredLink, setHoveredLink] = useState<JourneyLink | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const activeFocus = hoveredNode || selectedNode;

  // Filter nodes based on selected category tab
  const visibleNodes = data.nodes.filter((node) => {
    if (filter === "all") return true;
    if (filter === "active") return node.visits > 0 || (node.inflow > 0) || (node.outflow > 0);
    if (filter === "school_erp") return node.category === "school_erp" || node.id === "home" || node.id === "contact";
    if (filter === "services") return node.category === "services" || node.id === "home" || node.id === "contact";
    if (filter === "resources") return node.category === "resources" || node.id === "home" || node.id === "contact";
    return true;
  });

  const visibleNodeIds = new Set(visibleNodes.map((n) => n.id));

  // Filter links between visible nodes
  const visibleLinks = data.links.filter(
    (l) => visibleNodeIds.has(l.source) && visibleNodeIds.has(l.target),
  );

  const maxWeight = Math.max(...data.links.map((l) => l.weight), 1);

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0c111d] p-6 shadow-xl space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Compass size={16} />
            </span>
            <h2 className="text-base font-bold text-white tracking-tight">
              User Navigation Flow & Journey Map ({data.nodes.length} Pages)
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            2D plane mapping all {data.nodes.length} pages across your website (School ERP Suite, Engineering Services, Guides, Comparisons, and Inquiries). Connects pages in sequence with dynamic line thickness.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              filter === "all"
                ? "bg-blue-600 text-white font-medium shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            All Pages ({data.nodes.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("school_erp")}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              filter === "school_erp"
                ? "bg-blue-600 text-white font-medium shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            School ERP (8)
          </button>
          <button
            type="button"
            onClick={() => setFilter("services")}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              filter === "services"
                ? "bg-blue-600 text-white font-medium shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Services & Products (4)
          </button>
          <button
            type="button"
            onClick={() => setFilter("resources")}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              filter === "resources"
                ? "bg-blue-600 text-white font-medium shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Guides & Blog (6)
          </button>
          <button
            type="button"
            onClick={() => setFilter("active")}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              filter === "active"
                ? "bg-blue-600 text-white font-medium shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Active Visited Only
          </button>
        </div>
      </div>

      {/* Main 2D Flow Canvas */}
      <div className="relative w-full overflow-x-auto rounded-xl border border-slate-800/90 bg-[#080d1a] p-2">
        {/* Stage Columns Watermark Headers */}
        <div className="min-w-[1100px] grid grid-cols-5 text-center pointer-events-none text-[10px] font-mono uppercase tracking-widest text-slate-500 pt-2 pb-1">
          <div>Stage 1: Entry Hubs</div>
          <div>Stage 2: School ERP Suite</div>
          <div>Stage 3: Services & Health</div>
          <div>Stage 4: Guides & Insights</div>
          <div>Stage 5: Conversion</div>
        </div>

        <svg
          viewBox="0 0 1440 760"
          className="w-full min-w-[1100px] h-auto select-none pt-2"
          style={{ minHeight: "560px" }}
        >
          <defs>
            {/* Arrowhead Markers - userSpaceOnUse prevents giant scaling with stroke width */}
            <marker
              id="arrow-default"
              viewBox="0 0 10 10"
              refX="27"
              refY="5"
              markerUnits="userSpaceOnUse"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 1 2 L 8 5 L 1 8 z" fill="#3b82f6" opacity="0.8" />
            </marker>
            <marker
              id="arrow-active"
              viewBox="0 0 10 10"
              refX="27"
              refY="5"
              markerUnits="userSpaceOnUse"
              markerWidth="8"
              markerHeight="8"
              orient="auto-start-reverse"
            >
              <path d="M 1 2 L 9 5 L 1 8 z" fill="#60a5fa" opacity="1" />
            </marker>

            {/* Gradient Paths */}
            {visibleLinks.map((link) => {
              const srcCoord = ALL_NODE_COORDINATES[link.source];
              const tgtCoord = ALL_NODE_COORDINATES[link.target];
              if (!srcCoord || !tgtCoord) return null;
              return (
                <linearGradient
                  key={`grad-${link.source}-${link.target}`}
                  id={`grad-${link.source}-${link.target}`}
                  gradientUnits="userSpaceOnUse"
                  x1={srcCoord.x}
                  y1={srcCoord.y}
                  x2={tgtCoord.x}
                  y2={tgtCoord.y}
                >
                  <stop offset="0%" stopColor={srcCoord.color} stopOpacity="0.8" />
                  <stop offset="100%" stopColor={tgtCoord.color} stopOpacity="0.8" />
                </linearGradient>
              );
            })}
          </defs>

          {/* Grid lines background */}
          <g opacity="0.06">
            {Array.from({ length: 15 }).map((_, i) => (
              <line
                key={`grid-x-${i}`}
                x1={i * 100}
                y1="0"
                x2={i * 100}
                y2="760"
                stroke="#64748b"
                strokeDasharray="4 4"
              />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={`grid-y-${i}`}
                x1="0"
                y1={i * 100}
                x2="1440"
                y2={i * 100}
                stroke="#64748b"
                strokeDasharray="4 4"
              />
            ))}
          </g>

          {/* 1. Curved Bézier Navigation Links - Sleek, thin hairlines that scale gently */}
          <g>
            {visibleLinks.map((link) => {
              const s = ALL_NODE_COORDINATES[link.source];
              const t = ALL_NODE_COORDINATES[link.target];
              if (!s || !t) return null;

              const isLinkActive =
                (hoveredNode && (link.source === hoveredNode || link.target === hoveredNode)) ||
                (hoveredLink?.source === link.source && hoveredLink?.target === link.target);

              const isDimmed =
                activeFocus &&
                !isLinkActive &&
                link.source !== activeFocus &&
                link.target !== activeFocus;

              const dx = (t.x - s.x) * 0.5;
              const pathD = `M ${s.x} ${s.y} C ${s.x + dx} ${s.y}, ${t.x - dx} ${t.y}, ${t.x} ${t.y}`;

              // Thin hairline (1.2px) that increases subtly with relative volume (up to 3.5px)
              const relativeFlowRatio = maxWeight > 1 ? (link.weight - 1) / (maxWeight - 1) : 0;
              const baseWidth = 1.2 + relativeFlowRatio * 2.3;

              return (
                <g key={`${link.source}->${link.target}`}>
                  {/* Invisible wide hover area for effortless targeting */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={18}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredLink(link)}
                    onMouseLeave={() => setHoveredLink(null)}
                  />

                  {/* Sleek flow line */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={`url(#grad-${link.source}-${link.target})`}
                    strokeWidth={isLinkActive ? baseWidth + 0.8 : baseWidth}
                    opacity={isDimmed ? 0.15 : isLinkActive ? 1 : 0.65}
                    markerEnd={isLinkActive ? "url(#arrow-active)" : "url(#arrow-default)"}
                    className="transition-all duration-200 pointer-events-none"
                  />

                  {/* Subtle directional pulse for active/higher-traffic flows */}
                  {(isLinkActive || link.weight >= 5) && !isDimmed && (
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth={1}
                      strokeDasharray="4 12"
                      opacity={isLinkActive ? 0.85 : 0.4}
                      className="pointer-events-none animate-flow"
                    />
                  )}
                </g>
              );
            })}
          </g>

          {/* 2. All 21 Page Nodes */}
          {visibleNodes.map((node) => {
            const coord = ALL_NODE_COORDINATES[node.id];
            if (!coord) return null;

            const isNodeActive = activeFocus === node.id;
            const isConnected =
              hoveredLink && (hoveredLink.source === node.id || hoveredLink.target === node.id);

            const isDimmed = activeFocus && !isNodeActive && !isConnected;

            return (
              <g
                key={node.id}
                className="cursor-pointer transition-transform duration-200"
                style={{
                  transform: isNodeActive ? "scale(1.08)" : "scale(1)",
                  transformOrigin: `${coord.x}px ${coord.y}px`,
                }}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
              >
                {isNodeActive && (
                  <circle
                    cx={coord.x}
                    cy={coord.y}
                    r="36"
                    fill={coord.color}
                    opacity="0.2"
                    className="animate-pulse"
                  />
                )}

                <circle
                  cx={coord.x}
                  cy={coord.y}
                  r="22"
                  fill="#0e1424"
                  stroke={isNodeActive ? "#60a5fa" : coord.color}
                  strokeWidth={isNodeActive ? "2.5" : "1.6"}
                  opacity={isDimmed ? 0.25 : 1}
                  className="transition-all duration-200 shadow-md"
                />

                <circle
                  cx={coord.x}
                  cy={coord.y}
                  r="5.5"
                  fill={coord.color}
                  opacity={isDimmed ? 0.3 : 0.95}
                />

                {/* Page Label */}
                <text
                  x={coord.x}
                  y={coord.y + 34}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="10"
                  fontWeight="600"
                  opacity={isDimmed ? 0.25 : 1}
                  className="font-sans pointer-events-none"
                >
                  {node.name}
                </text>

                {/* Visit Counter */}
                <text
                  x={coord.x}
                  y={coord.y + 46}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="9"
                  fontFamily="monospace"
                  opacity={isDimmed ? 0.25 : 0.85}
                  className="pointer-events-none"
                >
                  {node.visits} visits
                </text>
              </g>
            );
          })}
        </svg>

        {/* Dynamic Tooltip on Link Hover */}
        {hoveredLink && (
          <div className="absolute bottom-4 right-4 rounded-xl border border-slate-700 bg-slate-900/95 p-3.5 shadow-2xl backdrop-blur-md text-xs space-y-1.5 max-w-xs">
            <div className="flex items-center gap-1.5 font-bold text-white">
              <span className="capitalize text-blue-400">
                {data.nodes.find((n) => n.id === hoveredLink.source)?.name || hoveredLink.source}
              </span>
              <ArrowRight size={12} className="text-slate-400" />
              <span className="capitalize text-emerald-400">
                {data.nodes.find((n) => n.id === hoveredLink.target)?.name || hoveredLink.target}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-300 font-mono pt-1 border-t border-slate-800">
              <span>Traffic Volume:</span>
              <strong className="text-white">{hoveredLink.weight} visitors</strong>
            </div>
            <div className="flex items-center justify-between text-slate-300 font-mono">
              <span>Path Retention:</span>
              <strong className="text-emerald-400">{hoveredLink.percentage}% of origin</strong>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Insights: Top Corridors & Acquisition Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
        {/* Top User Journey Pathways */}
        <div className="rounded-xl border border-slate-800 bg-[#090e1a] p-4.5">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-2">
              <TrendingUp size={14} className="text-blue-400" /> Top Navigation Sequences
            </span>
            <span className="text-[11px] text-slate-400">By visitor volume</span>
          </div>

          <div className="space-y-2.5">
            {data.topPathsSummary.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-6 text-center">
                No multi-page journeys recorded yet. Live transitions will rank here.
              </p>
            ) : (
              data.topPathsSummary.map((path, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/70 border border-slate-800/80 hover:border-slate-700 text-xs transition-colors"
                >
                  <div className="flex items-center gap-2 font-medium text-slate-200">
                    <span className="w-4.5 h-4.5 rounded-full bg-slate-800 text-slate-400 text-[10px] flex items-center justify-center font-mono">
                      {idx + 1}
                    </span>
                    <span>{path.from}</span>
                    <ArrowRight size={12} className="text-slate-500" />
                    <span className="text-blue-300">{path.to}</span>
                  </div>

                  <div className="flex items-center gap-3 font-mono text-slate-400">
                    <span className="text-white font-semibold">{path.count} users</span>
                    <span className="px-1.5 py-0.5 rounded bg-blue-950/60 border border-blue-800/50 text-blue-300 text-[10px]">
                      {path.pct}%
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Inbound Acquisition Channels */}
        <div className="rounded-xl border border-slate-800 bg-[#090e1a] p-4.5">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-2">
              <Globe size={14} className="text-emerald-400" /> Inbound Acquisition Entry
            </span>
            <span className="text-[11px] text-slate-400">Where journeys begin</span>
          </div>

          <div className="space-y-2.5">
            {data.acquisitionChannels.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-6 text-center">
                No inbound acquisition traffic captured yet.
              </p>
            ) : (
              data.acquisitionChannels.map((ac, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800/80 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-200">{ac.name}</span>
                    <span className="font-mono text-slate-400">
                      <strong className="text-white">{ac.count}</strong> entries ({ac.pct}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400"
                      style={{ width: `${ac.pct}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes flowAnimation {
          from {
            stroke-dashoffset: 40;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        .animate-flow {
          animation: flowAnimation 1.6s linear infinite;
        }
      `}</style>
    </div>
  );
}
