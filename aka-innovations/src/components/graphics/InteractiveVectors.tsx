"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface VectorProps {
  className?: string;
  activeHighlight?: number;
}

/**
 * Flat editorial vector illustration (browser + CMS + floating laptop + gears + dotted connectors)
 * with hover-reactive gears, nodes, and connector pulses.
 */
export function CmsWebArchitectureVector({ className = "" }: VectorProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 460 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        {/* Soft organic backdrop blob */}
        <path
          d="M78 158C56 105 104 42 184 36C264 30 356 64 388 134C420 204 374 294 274 312C174 330 100 211 78 158Z"
          className="fill-slate-100/90 dark:fill-slate-800/40 transition-colors"
        />

        {/* Cloud silhouettes */}
        <path
          d="M95 245C95 234 104 226 115 226C118 214 129 206 142 206C157 206 169 217 170 231C179 232 186 239 186 248H95V245Z"
          className="fill-slate-200/80 dark:fill-slate-700/40"
        />
        <path
          d="M275 248C275 236 285 227 297 227C301 213 314 203 330 203C348 203 363 217 364 235C374 236 382 244 382 254H275V248Z"
          className="fill-slate-200/80 dark:fill-slate-700/40"
        />

        {/* Dotted connectors */}
        <path
          d="M120 72H154V92"
          className="stroke-slate-400 dark:stroke-slate-500"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M204 260V295H124"
          className="stroke-slate-400 dark:stroke-slate-500"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M362 232V272H316"
          className="stroke-slate-400 dark:stroke-slate-500"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Top rotating gears */}
        <motion.g
          animate={{ rotate: hoveredNode === "gear" ? 180 : 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          style={{ originX: "162px", originY: "44px" }}
          onMouseEnter={() => setHoveredNode("gear")}
          onMouseLeave={() => setHoveredNode(null)}
          className="cursor-pointer"
        >
          <circle cx="162" cy="44" r="10" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3" strokeDasharray="3 3" />
          <circle cx="162" cy="44" r="4" className="fill-teal-600 dark:fill-teal-400" />
        </motion.g>
        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          style={{ originX: "194px", originY: "62px" }}
        >
          <circle cx="194" cy="62" r="12" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="3.5" strokeDasharray="4 3" />
          <circle cx="194" cy="62" r="4.5" className="fill-sky-600 dark:fill-sky-400" />
        </motion.g>
        <line x1="168" y1="36" x2="200" y2="52" className="stroke-teal-500/60" strokeWidth="1.5" />
        <line x1="156" y1="52" x2="188" y2="70" className="stroke-teal-500/60" strokeWidth="1.5" />

        {/* Left big gear */}
        <motion.g
          whileHover={{ rotate: 90, scale: 1.08 }}
          transition={{ type: "spring", stiffness: 200, damping: 16 }}
          style={{ originX: "78px", originY: "132px" }}
          className="cursor-pointer"
        >
          <circle cx="78" cy="132" r="17" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="5" strokeDasharray="3.5 3.5" />
          <circle cx="78" cy="132" r="9" className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />
        </motion.g>
        <circle cx="110" cy="166" r="5" className="fill-rose-500" />

        {/* Label: cms */}
        <text
          x="56"
          y="88"
          className="fill-slate-600 dark:fill-slate-300 font-mono text-[22px] font-semibold"
        >
          cms
        </text>

        {/* Main Browser Card */}
        <motion.g
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
          className="cursor-pointer"
        >
          <rect
            x="132"
            y="84"
            width="174"
            height="176"
            rx="10"
            className="fill-[#43727b] dark:fill-slate-800 stroke-slate-300/60 dark:stroke-slate-600"
            strokeWidth="1.5"
          />
          {/* Browser Top Bar */}
          <text x="142" y="102" className="fill-white/90 font-mono text-[10px] font-bold">
            www
          </text>
          <circle cx="272" cy="96" r="3" className="fill-rose-400" />
          <circle cx="283" cy="96" r="3" className="fill-amber-300" />
          <circle cx="294" cy="96" r="3" className="fill-emerald-400" />
          {/* Nav pills */}
          <rect x="210" y="104" width="18" height="3.5" rx="1.5" className="fill-slate-800/60 dark:fill-slate-600" />
          <rect x="232" y="104" width="18" height="3.5" rx="1.5" className="fill-white" />
          <rect x="254" y="104" width="18" height="3.5" rx="1.5" className="fill-slate-800/60 dark:fill-slate-600" />
          <rect x="276" y="104" width="18" height="3.5" rx="1.5" className="fill-slate-800/60 dark:fill-slate-600" />

          {/* Hero banner inside browser */}
          <rect x="144" y="114" width="150" height="44" rx="5" className="fill-white dark:fill-slate-900" />
          <path d="M148 136L153 132V140L148 136Z" className="fill-slate-700 dark:fill-slate-400" />
          <path d="M290 136L285 132V140L290 136Z" className="fill-slate-700 dark:fill-slate-400" />

          {/* 4-module dark band */}
          <rect x="132" y="176" width="174" height="52" className="fill-[#1c283d] dark:fill-slate-950" />
          {[0, 1, 2, 3].map((idx) => (
            <motion.rect
              key={idx}
              x={143 + idx * 40}
              y="184"
              width="32"
              height="36"
              rx="4"
              className="fill-white dark:fill-slate-800"
              whileHover={{ y: -3 }}
            />
          ))}

          {/* Bottom text lines */}
          <rect x="144" y="236" width="68" height="3" rx="1.5" className="fill-white/70 dark:fill-slate-500" />
          <rect x="144" y="243" width="52" height="3" rx="1.5" className="fill-white/50 dark:fill-slate-600" />
          <rect x="224" y="236" width="70" height="3" rx="1.5" className="fill-white/70 dark:fill-slate-500" />
          <rect x="224" y="243" width="56" height="3" rx="1.5" className="fill-white/50 dark:fill-slate-600" />
        </motion.g>

        {/* Top-right floating wireframe card */}
        <motion.g
          whileHover={{ scale: 1.06, rotate: 2 }}
          className="cursor-pointer"
        >
          <rect
            x="312"
            y="68"
            width="68"
            height="44"
            rx="4"
            className="fill-white dark:fill-slate-900 stroke-slate-500 dark:stroke-slate-400"
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
          <circle cx="332" cy="86" r="6" className="fill-slate-300 dark:fill-slate-600" />
          <circle cx="358" cy="86" r="6" className="fill-slate-300 dark:fill-slate-600" />
          <path d="M322 102C322 97 342 97 342 102" className="fill-slate-200 dark:fill-slate-700" />
          <path d="M348 102C348 97 368 97 368 102" className="fill-slate-200 dark:fill-slate-700" />
        </motion.g>

        {/* </> Code Badge */}
        <motion.text
          x="366"
          y="142"
          whileHover={{ scale: 1.15 }}
          className="fill-slate-700 dark:fill-cyan-400 font-mono text-[15px] font-bold cursor-pointer"
        >
          {"</>"}
        </motion.text>

        {/* Floating Chat Bubble */}
        <motion.g whileHover={{ scale: 1.1 }} className="cursor-pointer">
          <rect x="308" y="160" width="34" height="22" rx="11" className="fill-teal-600 dark:fill-teal-500" />
          <circle cx="319" cy="171" r="2" className="fill-white" />
          <circle cx="325" cy="171" r="2" className="fill-white" />
          <circle cx="331" cy="171" r="2" className="fill-white" />
        </motion.g>

        {/* Right Laptop Node */}
        <motion.g whileHover={{ y: -4 }} className="cursor-pointer">
          <rect x="316" y="196" width="76" height="48" rx="4" className="fill-slate-800 dark:fill-slate-700 stroke-slate-300 dark:stroke-slate-500" strokeWidth="2" />
          <polygon points="316,196 392,196 392,244" className="fill-white/5" />
          <rect x="308" y="244" width="92" height="5" rx="2.5" className="fill-slate-300 dark:fill-slate-500" />
        </motion.g>

        {/* Bottom Media Frame */}
        <motion.g whileHover={{ y: -3 }} className="cursor-pointer">
          <rect x="148" y="280" width="66" height="42" rx="4" className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-400" strokeWidth="2" />
          <polygon points="154,316 172,294 186,308 196,298 208,316" className="fill-slate-300 dark:fill-slate-600" />
        </motion.g>

        {/* Code Stack Lines */}
        <g className="fill-slate-700 dark:fill-slate-300">
          <rect x="266" y="266" width="44" height="3.5" rx="1.5" />
          <rect x="266" y="273" width="56" height="3.5" rx="1.5" />
          <rect x="266" y="280" width="38" height="3.5" rx="1.5" />
          <rect x="266" y="287" width="48" height="3.5" rx="1.5" />
        </g>
        <g className="fill-teal-600 dark:fill-teal-400">
          <rect x="64" y="258" width="36" height="3" rx="1.5" />
          <rect x="64" y="265" width="46" height="3" rx="1.5" />
          <rect x="64" y="272" width="32" height="3" rx="1.5" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Interactive Flat-Vector Mobile Schedule & Checkmarks Scene
 * (Inspired directly by reference #2: interactive calendar checkmarks, notification bell, soft organic blob)
 */
export function MobileScheduleVector({ className = "" }: VectorProps) {
  const [checkedCells, setCheckedCells] = useState<number[]>([5, 11, 14]);
  const [bellPing, setBellPing] = useState(false);

  const toggleCell = (idx: number) => {
    setCheckedCells((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 380 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        {/* Organic soft blob */}
        <path
          d="M68 148C48 92 98 38 172 44C246 50 324 88 334 166C344 244 268 310 176 308C84 306 88 204 68 148Z"
          className="fill-indigo-100/80 dark:fill-indigo-950/40"
        />

        {/* Dotted decorative arcs & dot grid */}
        <path
          d="M52 106C28 140 36 218 68 248"
          className="stroke-slate-400 dark:stroke-slate-500"
          strokeWidth="1.8"
          strokeDasharray="4 4"
        />
        <path
          d="M312 162C338 192 330 250 296 276"
          className="stroke-slate-400 dark:stroke-slate-500"
          strokeWidth="1.8"
          strokeDasharray="4 4"
        />

        {/* Dot matrix accents */}
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <circle
              key={`dot-${r}-${c}`}
              cx={36 + c * 9}
              cy={192 + r * 9}
              r="1.8"
              className="fill-slate-700 dark:fill-slate-400"
            />
          ))
        )}
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <circle
              key={`dot2-${r}-${c}`}
              cx={264 + c * 9}
              cy={70 + r * 9}
              r="1.8"
              className="fill-slate-700 dark:fill-slate-400"
            />
          ))
        )}

        {/* Phone Frame */}
        <rect
          x="100"
          y="30"
          width="176"
          height="294"
          rx="22"
          className="fill-slate-900 dark:fill-slate-950 stroke-slate-700 dark:stroke-slate-700"
          strokeWidth="3"
        />
        <rect
          x="108"
          y="38"
          width="160"
          height="278"
          rx="16"
          className="fill-teal-50 dark:fill-slate-900"
        />

        {/* Floating Chat Tooltip */}
        <motion.g
          whileHover={{ y: -3 }}
          className="cursor-pointer"
        >
          <rect
            x="160"
            y="22"
            width="64"
            height="32"
            rx="6"
            className="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-400"
            strokeWidth="1.5"
          />
          <rect x="170" y="31" width="44" height="3" rx="1.5" className="fill-teal-400" />
          <rect x="170" y="38" width="32" height="3" rx="1.5" className="fill-indigo-400" />
        </motion.g>

        {/* Date Card */}
        <rect x="120" y="64" width="44" height="44" rx="8" className="fill-rose-200 dark:fill-rose-500/30" />
        <text x="130" y="88" className="fill-slate-900 dark:fill-white font-bold text-[18px]">
          13
        </text>
        <text x="131" y="100" className="fill-slate-700 dark:fill-rose-200 font-semibold text-[9px]">
          LIVE
        </text>

        {/* Top lines beside date */}
        <rect x="174" y="72" width="80" height="4" rx="2" className="fill-indigo-400/70" />
        <rect x="174" y="81" width="66" height="4" rx="2" className="fill-indigo-300/70" />
        <rect x="174" y="90" width="74" height="4" rx="2" className="fill-teal-400/70" />

        {/* Interactive Calendar Tile Grid (click tiles to toggle!) */}
        {Array.from({ length: 16 }).map((_, idx) => {
          const row = Math.floor(idx / 4);
          const col = idx % 4;
          const x = 120 + col * 34;
          const y = 120 + row * 28;
          const isChecked = checkedCells.includes(idx);

          if (idx === 9) {
            // Interactive Notification Bell Tile
            return (
              <motion.g
                key={idx}
                whileTap={{ scale: 0.9 }}
                animate={bellPing ? { rotate: [0, -14, 14, -8, 0] } : {}}
                onClick={() => setBellPing((b) => !b)}
                style={{ originX: `${x + 14}px`, originY: `${y + 11}px` }}
                className="cursor-pointer"
              >
                <rect x={x} y={y} width="28" height="22" rx="4" className="fill-rose-300 dark:fill-rose-500/50" />
                <path
                  d={`M${x + 14} ${y + 5}C${x + 11} ${y + 5} ${x + 9} ${y + 7.5} ${x + 9} ${y + 11}V${y + 14}L${x + 7.5} ${y + 16}H${x + 20.5}L${x + 19} ${y + 14}V${y + 11}C${x + 19} ${y + 7.5} ${x + 17} ${y + 5} ${x + 14} ${y + 5}Z`}
                  className="fill-white"
                />
              </motion.g>
            );
          }

          return (
            <motion.g
              key={idx}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => toggleCell(idx)}
              className="cursor-pointer"
            >
              <rect
                x={x}
                y={y}
                width="28"
                height="22"
                rx="4"
                className={
                  isChecked
                    ? "fill-indigo-500 dark:fill-indigo-500"
                    : idx % 3 === 0
                      ? "fill-teal-300/70 dark:fill-teal-500/30"
                      : "fill-white dark:fill-slate-800 stroke-indigo-300 dark:stroke-slate-600"
                }
                strokeWidth="1.2"
              />
              {isChecked && (
                <path
                  d={`M${x + 9} ${y + 11}L${x + 12.5} ${y + 14.5}L${x + 19.5} ${y + 7.5}`}
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </motion.g>
          );
        })}

        {/* Bottom 3 Timeline Status Pills */}
        <rect x="120" y="238" width="134" height="16" rx="8" className="fill-teal-400/70 dark:fill-teal-500/40" />
        <circle cx="130" cy="246" r="5" className="stroke-white" strokeWidth="1.5" />
        <rect x="120" y="260" width="134" height="16" rx="8" className="fill-rose-300/80 dark:fill-rose-500/40" />
        <circle cx="130" cy="268" r="5" className="stroke-white" strokeWidth="1.5" />
        <rect x="120" y="282" width="134" height="16" rx="8" className="fill-indigo-400/80 dark:fill-indigo-500/40" />
        <circle cx="130" cy="290" r="5" className="stroke-white" strokeWidth="1.5" />

        {/* Organic Leaves */}
        <path
          d="M84 316C68 292 78 268 96 276C106 280 104 306 100 316H84Z"
          className="fill-indigo-400/70 dark:fill-indigo-500/40"
        />
        <path
          d="M284 316C296 290 286 254 270 264C258 272 264 304 268 316H284Z"
          className="fill-indigo-400/70 dark:fill-indigo-500/40"
        />
      </svg>
    </div>
  );
}

/**
 * Interactive AI Agent Workflow & Orchestration Vector
 */
export function AiAgentPipelineVector({ className = "" }: VectorProps) {
  const [activeNode, setActiveNode] = useState(0);
  const targets = ["Attendance", "Reports", "Alerts"];

  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 420 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        <path
          d="M52 140C36 86 92 38 190 42C288 46 374 96 364 174C354 252 246 278 156 268C66 258 68 194 52 140Z"
          className="fill-cyan-50/90 dark:fill-slate-800/40"
        />

        {/* Prompt Input Node */}
        <rect
          x="26"
          y="108"
          width="112"
          height="78"
          rx="12"
          className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="1.5"
        />
        <circle cx="44" cy="126" r="4" className="fill-cyan-500" />
        <rect x="54" y="124" width="60" height="4" rx="2" className="fill-slate-700 dark:fill-slate-300" />
        <rect x="40" y="142" width="84" height="4" rx="2" className="fill-slate-300 dark:fill-slate-600" />
        <rect x="40" y="152" width="68" height="4" rx="2" className="fill-slate-300 dark:fill-slate-600" />
        <rect x="40" y="164" width="48" height="10" rx="5" className="fill-cyan-500/20" />

        {/* Connector from Input to Center Hub */}
        <path d="M138 147H182" className="stroke-cyan-500" strokeWidth="2" strokeDasharray="4 4" />

        {/* Central Rotating Orchestrator Gear */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ originX: "212px", originY: "147px" }}
        >
          <circle cx="212" cy="147" r="24" className="stroke-cyan-500 dark:stroke-cyan-400" strokeWidth="4" strokeDasharray="5 4" />
        </motion.g>
        <circle cx="212" cy="147" r="16" className="fill-slate-900 dark:fill-cyan-500" />
        <circle cx="212" cy="147" r="6" className="fill-cyan-400 dark:fill-slate-950" />

        {/* Connectors to 3 Action Nodes */}
        {targets.map((label, idx) => {
          const y = 62 + idx * 78;
          const isSelected = activeNode === idx;
          return (
            <g key={label} onMouseEnter={() => setActiveNode(idx)} onClick={() => setActiveNode(idx)} className="cursor-pointer">
              <path
                d={`M236 147 C266 147, 264 ${y + 18}, 288 ${y + 18}`}
                className={isSelected ? "stroke-emerald-500" : "stroke-slate-300 dark:stroke-slate-600"}
                strokeWidth={isSelected ? "2.5" : "1.8"}
                strokeDasharray="4 4"
              />
              <motion.g animate={{ scale: isSelected ? 1.04 : 1 }}>
                <rect
                  x="288"
                  y={y - 4}
                  width="106"
                  height="44"
                  rx="10"
                  className={
                    isSelected
                      ? "fill-white dark:fill-slate-800 stroke-emerald-500"
                      : "fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
                  }
                  strokeWidth="1.8"
                />
                <circle cx="306" cy={y + 18} r="6" className={isSelected ? "fill-emerald-500" : "fill-slate-300 dark:fill-slate-700"} />
                <text
                  x="320"
                  y={y + 22}
                  className="fill-slate-800 dark:fill-slate-200 font-semibold text-[11px]"
                >
                  {label}
                </text>
              </motion.g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Interactive Cloud & Microservices Vector
 */
export function CloudMicroservicesVector({ className = "" }: VectorProps) {
  const [activeTier, setActiveTier] = useState(0);

  return (
    <div className={`relative select-none ${className}`}>
      <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <path
          d="M44 134C32 76 112 28 214 38C316 48 386 108 368 188C350 268 232 280 144 264C56 248 56 192 44 134Z"
          className="fill-indigo-50/90 dark:fill-slate-800/40"
        />
        {/* Top Cloud Gateway */}
        <path
          d="M148 92C148 76 160 64 176 64C182 48 198 38 216 38C238 38 256 54 258 74C272 76 282 86 282 100H148V92Z"
          className="fill-white dark:fill-slate-900 stroke-indigo-400"
          strokeWidth="2"
        />
        <text x="184" y="88" className="fill-indigo-600 dark:fill-indigo-300 font-mono text-[11px] font-bold">
          API GATEWAY
        </text>

        {/* Sync lines */}
        <path d="M214 100V138" className="stroke-indigo-400" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M96 138H326" className="stroke-indigo-300 dark:stroke-slate-600" strokeWidth="2" />
        {[96, 214, 326].map((x, idx) => (
          <g key={x} onMouseEnter={() => setActiveTier(idx)} className="cursor-pointer">
            <path d={`M${x} 138V162`} className="stroke-indigo-400" strokeWidth="2" strokeDasharray="3 3" />
            <motion.rect
              x={x - 42}
              y="162"
              width="84"
              height="68"
              rx="10"
              animate={{ y: activeTier === idx ? 156 : 162 }}
              className={
                activeTier === idx
                  ? "fill-white dark:fill-slate-800 stroke-indigo-500"
                  : "fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
              }
              strokeWidth="1.8"
            />
            <rect x={x - 28} y={activeTier === idx ? 172 : 178} width="56" height="6" rx="3" className="fill-indigo-500/70" />
            <rect x={x - 28} y={activeTier === idx ? 186 : 192} width="42" height="4" rx="2" className="fill-slate-300 dark:fill-slate-600" />
            <rect x={x - 28} y={activeTier === idx ? 196 : 202} width="48" height="4" rx="2" className="fill-slate-300 dark:fill-slate-600" />
            <circle cx={x} cy={activeTier === idx ? 212 : 218} r="4" className="fill-emerald-500" />
          </g>
        ))}

        {/* Database Cylinder Base */}
        <ellipse cx="214" cy="252" rx="48" ry="10" className="fill-indigo-100 dark:fill-slate-800 stroke-indigo-400" strokeWidth="1.8" />
        <path d="M166 252V270C166 276 187 280 214 280C241 280 262 276 262 270V252" className="fill-white dark:fill-slate-900 stroke-indigo-400" strokeWidth="1.8" />
      </svg>
    </div>
  );
}

/**
 * Interactive UI/UX Design System & Wireframes Vector
 */
export function DesignSystemTokensVector({ className = "" }: VectorProps) {
  const [selectedSwatch, setSelectedSwatch] = useState(0);
  const swatches = ["#38bdf8", "#818cf8", "#34d399", "#fbbf24"];

  return (
    <div className={`relative select-none ${className}`}>
      <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <path
          d="M54 150C38 92 98 34 196 40C294 46 376 102 362 184C348 266 238 280 150 266C62 252 70 208 54 150Z"
          className="fill-amber-50/80 dark:fill-slate-800/40"
        />

        {/* Artboard Frame */}
        <rect
          x="74"
          y="48"
          width="270"
          height="196"
          rx="14"
          className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="1.8"
        />
        {/* Spacing selection box */}
        <rect
          x="94"
          y="70"
          width="110"
          height="78"
          rx="8"
          className="stroke-cyan-500"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
        <text x="98" y="106" className="fill-slate-900 dark:fill-white font-bold text-[34px]">
          Aa
        </text>
        <rect x="98" y="120" width="84" height="4" rx="2" className="fill-slate-300 dark:fill-slate-600" />
        <rect x="98" y="130" width="60" height="4" rx="2" className="fill-slate-200 dark:fill-slate-700" />

        {/* Interactive Color Token Swatches */}
        {swatches.map((hex, idx) => (
          <motion.g
            key={hex}
            whileHover={{ scale: 1.15 }}
            onClick={() => setSelectedSwatch(idx)}
            className="cursor-pointer"
          >
            <circle
              cx={236 + idx * 26}
              cy="88"
              r="10"
              fill={hex}
              stroke={selectedSwatch === idx ? "#0f172a" : "transparent"}
              strokeWidth="2.5"
            />
          </motion.g>
        ))}

        {/* Interactive Button Preview reacting to swatch */}
        <rect
          x="224"
          y="114"
          width="98"
          height="32"
          rx="16"
          fill={swatches[selectedSwatch]}
        />
        <rect x="244" y="128" width="58" height="4" rx="2" className="fill-slate-950/80" />

        {/* Bottom Component Grid */}
        <rect x="94" y="166" width="230" height="58" rx="10" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.2" />
        <rect x="110" y="182" width="46" height="26" rx="13" fill={swatches[selectedSwatch]} fillOpacity="0.25" />
        <circle cx="142" cy="195" r="9" fill={swatches[selectedSwatch]} />
        <rect x="172" y="186" width="132" height="5" rx="2.5" className="fill-slate-300 dark:fill-slate-600" />
        <rect x="172" y="198" width="96" height="5" rx="2.5" className="fill-slate-200 dark:fill-slate-700" />
      </svg>
    </div>
  );
}

/**
 * Interactive Clinical Telemetry & Care Loop Vector
 */
export function ClinicalTelemetryVector({ className = "" }: VectorProps) {
  const [pulseActive, setPulseActive] = useState(true);

  return (
    <div className={`relative select-none ${className}`}>
      <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <path
          d="M46 146C34 86 106 34 206 40C306 46 378 104 364 184C350 264 234 280 144 264C54 248 58 206 46 146Z"
          className="fill-cyan-50/90 dark:fill-cyan-950/25"
        />

        {/* Vitals Monitor Frame */}
        <rect
          x="52"
          y="64"
          width="220"
          height="156"
          rx="14"
          className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="1.8"
        />
        <circle cx="72" cy="84" r="5" className="fill-emerald-500" />
        <text x="84" y="88" className="fill-slate-700 dark:fill-slate-200 font-mono text-[10px] font-bold">
          LIVE VITALS · HL7 SYNC
        </text>

        {/* Animated ECG Waveform */}
        <motion.path
          d="M68 144H106L118 118L132 170L148 104L164 162L176 144H256"
          stroke="#06b6d4"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.4 }}
          animate={{ pathLength: pulseActive ? [0.2, 1] : 1 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Metric Tiles inside monitor */}
        <rect x="68" y="180" width="84" height="24" rx="6" className="fill-cyan-50 dark:fill-cyan-950/40" />
        <text x="78" y="196" className="fill-cyan-700 dark:fill-cyan-300 font-bold text-[11px]">
          72 BPM · 98%
        </text>
        <rect x="164" y="180" width="90" height="24" rx="6" className="fill-emerald-50 dark:fill-emerald-950/40" />
        <text x="174" y="196" className="fill-emerald-700 dark:fill-emerald-300 font-bold text-[11px]">
          Triage: Normal
        </text>

        {/* Floating Doctor Mobile Alert Card */}
        <motion.g
          whileHover={{ y: -5 }}
          onClick={() => setPulseActive((p) => !p)}
          className="cursor-pointer"
        >
          <rect
            x="246"
            y="108"
            width="126"
            height="136"
            rx="16"
            className="fill-slate-900 dark:fill-slate-950 stroke-cyan-500/60"
            strokeWidth="2"
          />
          <rect x="256" y="120" width="106" height="112" rx="10" className="fill-white dark:fill-slate-900" />
          <circle cx="274" cy="140" r="9" className="fill-cyan-500/20" />
          <path d="M270 140H278M274 136V144" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />
          <rect x="290" y="135" width="58" height="4" rx="2" className="fill-slate-700 dark:fill-slate-200" />
          <rect x="290" y="143" width="42" height="3" rx="1.5" className="fill-slate-400" />
          <rect x="266" y="164" width="86" height="24" rx="6" className="fill-emerald-500/15" />
          <rect x="276" y="174" width="60" height="4" rx="2" className="fill-emerald-600 dark:fill-emerald-400" />
          <rect x="266" y="196" width="86" height="24" rx="6" className="fill-cyan-500/15" />
          <rect x="276" y="206" width="52" height="4" rx="2" className="fill-cyan-600 dark:fill-cyan-400" />
        </motion.g>
      </svg>
    </div>
  );
}

const VECTOR_MAP: Record<string, React.ComponentType<VectorProps>> = {
  "cms-web": CmsWebArchitectureVector,
  "ai-agent": AiAgentPipelineVector,
  "mobile-schedule": MobileScheduleVector,
  "cloud-microservices": CloudMicroservicesVector,
  "design-system": DesignSystemTokensVector,
  "clinical-telemetry": ClinicalTelemetryVector,
};

export function resolveVectorKey(
  key?: string | null,
  fallback:
    | "cms-web"
    | "ai-agent"
    | "mobile-schedule"
    | "cloud-microservices"
    | "design-system"
    | "clinical-telemetry" = "cms-web",
) {
  if (!key) return fallback;
  const normalized = key.trim().toLowerCase();
  if (
    normalized === "cms-web" ||
    normalized === "ai-agent" ||
    normalized === "mobile-schedule" ||
    normalized === "cloud-microservices" ||
    normalized === "design-system" ||
    normalized === "clinical-telemetry"
  ) {
    return normalized;
  }
  if (normalized.includes("ai") || normalized.includes("agent") || normalized.includes("cpu")) {
    return "ai-agent";
  }
  if (normalized.includes("cloud") || normalized.includes("micro") || normalized.includes("globe")) {
    return "cloud-microservices";
  }
  if (normalized.includes("mobile") || normalized.includes("iot") || normalized.includes("phone") || normalized.includes("app")) {
    return "mobile-schedule";
  }
  if (normalized.includes("design") || normalized.includes("ux") || normalized.includes("palette") || normalized.includes("sparkle")) {
    return "design-system";
  }
  if (normalized.includes("health") || normalized.includes("clinical") || normalized.includes("tele") || normalized.includes("heart")) {
    return "clinical-telemetry";
  }
  return fallback;
}

export function resolveVectorComponent(
  key?: string | null,
  fallback: React.ComponentType<VectorProps> = CmsWebArchitectureVector,
): React.ComponentType<VectorProps> {
  if (!key) return fallback;
  const normalized = key.trim().toLowerCase();
  if (VECTOR_MAP[normalized]) return VECTOR_MAP[normalized];
  const resolved = resolveVectorKey(key);
  return VECTOR_MAP[resolved] || fallback;
}

export function VectorGraphic({
  graphicKey,
  className = "",
}: {
  graphicKey?: string | null;
  className?: string;
}) {
  switch (resolveVectorKey(graphicKey)) {
    case "ai-agent":
      return <AiAgentPipelineVector className={className} />;
    case "cloud-microservices":
      return <CloudMicroservicesVector className={className} />;
    case "mobile-schedule":
      return <MobileScheduleVector className={className} />;
    case "design-system":
      return <DesignSystemTokensVector className={className} />;
    case "clinical-telemetry":
      return <ClinicalTelemetryVector className={className} />;
    case "cms-web":
    default:
      return <CmsWebArchitectureVector className={className} />;
  }
}

