"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  CheckmarkCircle02Icon,
  Database01Icon,
  DeliveryTruck01Icon,
  FileSpreadsheetIcon,
  GiftIcon,
  Layers01Icon,
  LockIcon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useId, useState, ViewTransition } from "react";
import type { ProjectCaseStudy, ProjectSpec } from "@/data/portfolio";

function XRayOverlay({ specs }: { specs: ProjectSpec[] }) {
  const prefersReduced = useReducedMotion();

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="absolute inset-0 z-20 flex flex-col justify-between bg-[#14181b]/90 p-5 text-[#faf6eb] backdrop-blur-sm sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-white/15 pb-3">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#f28b66]">
          System Architecture Specs
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-xs text-white/65">
          <span className="h-1.5 w-1.5 rounded-full bg-[#f28b66]" aria-hidden="true" />
          X-RAY ACTIVE
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {specs.map((spec, idx) => (
          <m.div
            key={spec.label}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.28,
              delay: prefersReduced ? 0 : 0.04 + idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-xl border border-white/15 bg-white/5 p-3.5 sm:p-4"
          >
            <p className="font-mono text-[0.7rem] uppercase tracking-wider text-white/60">
              {spec.label}
            </p>
            <p className="mt-1.5 text-sm font-medium leading-snug text-[#faf6eb]">
              {spec.value}
            </p>
          </m.div>
        ))}
      </div>
      <div className="flex items-center justify-between text-xs text-white/65">
        <span>Inspect engineering invariants &amp; data flow</span>
        <span className="font-mono">click to open case study</span>
      </div>
    </m.div>
  );
}

function TradeDeskPreview({ interactive }: { interactive: boolean }) {
  const uid = useId();
  const prefersReduced = useReducedMotion();
  const [splitCount, setSplitCount] = useState<2 | 3 | 4>(3);
  const [mode, setMode] = useState<"fifo" | "manual">("fifo");

  const totalPaise = 10000000; // ₹1,00,000.00
  const baseShare = Math.floor(totalPaise / splitCount);
  const remainder = totalPaise % splitCount;
  const shares = Array.from({ length: splitCount }, (_, idx) => {
    const paise = baseShare + (idx < remainder ? 1 : 0);
    return (paise / 100).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  });

  return (
    <div className="flex h-full flex-col justify-between gap-4 p-5 text-[#faf6eb] sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-3.5">
        <div className="flex items-center gap-2.5">
          <m.span
            aria-hidden="true"
            animate={
              prefersReduced
                ? undefined
                : { scale: [1, 1.3, 1], opacity: [0.75, 1, 0.75] }
            }
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"
          />
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/85">
            369 BIO-ENERGY · Ledger Flow
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 text-emerald-300">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} strokeWidth={1.75} aria-hidden="true" />
            GST &amp; Qty Verified
          </span>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-12 md:gap-4">
        <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-4 md:col-span-7">
          <div className="flex items-center justify-between gap-2 text-xs text-white/65">
            <span className="font-mono uppercase tracking-wider">
              Trade Linking Chain
            </span>
            {interactive ? (
              <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/25 p-0.5">
                {(["fifo", "manual"] as const).map((option) => {
                  const selected = mode === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMode(option)}
                      className={`relative z-10 rounded-full px-2.5 py-1 font-mono text-[0.7rem] uppercase transition-colors ${
                        selected
                          ? "font-semibold text-[#0f2419]"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      {selected && (
                        <m.span
                          layoutId={`${uid}-mode`}
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 30,
                          }}
                          className="absolute inset-0 -z-10 rounded-full bg-emerald-400"
                        />
                      )}
                      {option === "fifo" ? "FIFO Oldest" : "Admin Pick"}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="font-mono text-[0.7rem] text-emerald-300">
                FIFO Allocation
              </span>
            )}
          </div>

          <div className="my-4 flex flex-wrap items-center gap-2 sm:flex-nowrap">
            <div className="flex-1 rounded-lg border border-white/10 bg-black/20 p-2.5">
              <p className="font-mono text-[0.65rem] uppercase text-white/55">
                Purchase
              </p>
              <p className="mt-1 text-sm font-medium">Biomass Lot #114</p>
              <p className="font-mono text-xs text-emerald-300">42.50 MT</p>
            </div>
            <m.span
              animate={
                prefersReduced
                  ? undefined
                  : { x: [0, 3, 0], opacity: [0.55, 1, 0.55] }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="shrink-0 text-white/55"
              aria-hidden="true"
            >
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </m.span>
            <div className="flex-1 rounded-lg border border-white/10 bg-black/20 p-2.5">
              <p className="font-mono text-[0.65rem] uppercase text-white/55">
                Transport
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-sm font-medium">
                <HugeiconsIcon
                  icon={DeliveryTruck01Icon}
                  size={14}
                  strokeWidth={1.75}
                  className="text-emerald-300"
                  aria-hidden="true"
                />
                Trip #TR-088
              </p>
              <p className="font-mono text-xs text-white/70">Matched</p>
            </div>
            <m.span
              animate={
                prefersReduced
                  ? undefined
                  : { x: [0, 3, 0], opacity: [0.55, 1, 0.55] }
              }
              transition={{
                duration: 2.2,
                delay: 0.45,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="shrink-0 text-white/55"
              aria-hidden="true"
            >
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </m.span>
            <div className="flex-1 rounded-lg border border-white/10 bg-black/20 p-2.5">
              <p className="font-mono text-[0.65rem] uppercase text-white/55">
                Sale Invoice
              </p>
              <p className="mt-1 text-sm font-medium">INV-2026-088</p>
              <AnimatePresence mode="wait">
                <m.p
                  key={mode}
                  initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="font-mono text-xs text-emerald-300"
                >
                  {mode === "fifo" ? "Settling Oldest" : "Manual Target"}
                </m.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-white/65">
            <span>Backdated edit recalculation active</span>
            <span className="font-mono text-emerald-300">Supabase / Postgres</span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-black/25 p-4 md:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[0.7rem] uppercase tracking-wider text-white/65">
              Integer Paise Split
            </span>
            {interactive ? (
              <div className="flex items-center gap-1">
                {([2, 3, 4] as const).map((count) => {
                  const selected = splitCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setSplitCount(count)}
                      className={`relative z-10 min-h-7 min-w-7 rounded-md border px-2 font-mono text-xs transition-colors ${
                        selected
                          ? "border-emerald-300 text-emerald-200"
                          : "border-white/15 text-white/70 hover:border-white/35"
                      }`}
                    >
                      {selected && (
                        <m.span
                          layoutId={`${uid}-split`}
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 30,
                          }}
                          className="absolute inset-0 -z-10 rounded-[5px] bg-emerald-400/20"
                        />
                      )}
                      /{count}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="font-mono text-xs text-white/75">/3 shares</span>
            )}
          </div>

          <div className="my-3 space-y-1.5 font-mono text-xs">
            <div className="flex justify-between text-white/70">
              <span>Original Total</span>
              <span className="text-white">₹1,00,000.00</span>
            </div>
            {shares.map((share, idx) => (
              <m.div
                key={`${splitCount}-${idx}`}
                initial={prefersReduced ? false : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.2,
                  delay: idx * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex justify-between rounded bg-white/5 px-2 py-1"
              >
                <span className="text-white/65">Share {idx + 1}</span>
                <span className="text-emerald-300">₹{share}</span>
              </m.div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[0.7rem] text-emerald-300">
            <span>Sum Variance</span>
            <span>₹0.00 (Exact)</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/65">
        <span>Quantity &amp; GST gates enforce clean trade closure</span>
        <span className="font-mono">01 / BIOMASS TRADING</span>
      </div>
    </div>
  );
}

function IpoLogPreview({ interactive }: { interactive: boolean }) {
  const uid = useId();
  const prefersReduced = useReducedMotion();
  const [unit, setUnit] = useState<"lots" | "shares">("lots");
  const lots = 4;
  const lotSize = 15;
  const issuePrice = 940;
  const totalShares = lots * lotSize;
  const invested = totalShares * issuePrice;
  const allottedLots = 2;
  const allottedShares = allottedLots * lotSize;
  const refund = (totalShares - allottedShares) * issuePrice;

  return (
    <div className="flex h-full flex-col justify-between gap-4 p-5 text-[#faf6eb] sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-3.5">
        <div className="flex items-center gap-2.5">
          <HugeiconsIcon
            icon={Database01Icon}
            size={16}
            strokeWidth={1.75}
            className="text-sky-300"
            aria-hidden="true"
          />
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/85">
            IPOLog · Settlement Engine
          </span>
        </div>
        <div className="flex items-center gap-2">
          {interactive ? (
            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/25 p-0.5">
              {(["lots", "shares"] as const).map((u) => {
                const selected = unit === u;
                return (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`relative z-10 rounded-full px-2.5 py-1 font-mono text-[0.7rem] uppercase transition-colors ${
                      selected
                        ? "font-semibold text-[#0f1d33]"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {selected && (
                      <m.span
                        layoutId={`${uid}-unit`}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 30,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-sky-300"
                      />
                    )}
                    {u}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="rounded-full border border-sky-300/35 bg-sky-300/10 px-2.5 py-0.5 font-mono text-xs text-sky-200">
              Batch Limit: 450 records
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-12 md:gap-4">
        <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-4 md:col-span-7">
          <div className="flex items-center justify-between text-xs text-white/65">
            <span className="font-mono uppercase tracking-wider">
              Account Allotment Preview
            </span>
            <AnimatePresence mode="wait">
              <m.span
                key={unit}
                initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="font-mono text-sky-300"
              >
                {unit === "lots"
                  ? `${lots} Lots applied (${allottedLots} allotted)`
                  : `${totalShares} Shares applied (${allottedShares} allotted)`}
              </m.span>
            </AnimatePresence>
          </div>

          <div className="my-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-white/10 bg-black/25 p-3">
              <p className="font-mono text-[0.65rem] uppercase text-white/60">
                Investment Preview
              </p>
              <p className="mt-1 font-mono text-base font-semibold text-white">
                ₹{invested.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/25 p-3">
              <p className="font-mono text-[0.65rem] uppercase text-white/60">
                Refund Preview
              </p>
              <p className="mt-1 font-mono text-base font-semibold text-sky-300">
                ₹{refund.toLocaleString("en-IN")}
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between font-mono text-[0.7rem] text-white/70">
              <span>Firestore Atomic Batch</span>
              <span>450 / 450 max records</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <m.div
                initial={prefersReduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-4/5 origin-left rounded-full bg-sky-300"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-black/25 p-4 md:col-span-5">
          <span className="font-mono text-[0.7rem] uppercase tracking-wider text-white/65">
            Partner Profit &amp; Balances
          </span>

          <svg
            viewBox="0 0 240 84"
            className="my-2 h-20 w-full"
            role="img"
            aria-label="Settlement trend preview"
          >
            <m.path
              d="M8 68 C 45 64, 65 40, 102 45 C 142 50, 175 18, 232 14"
              fill="none"
              stroke="#93c5fd"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={prefersReduced ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle cx="102" cy="45" r="4" fill="#93c5fd" />
            {!prefersReduced && (
              <m.circle
                cx="232"
                cy="14"
                r="8"
                fill="none"
                stroke="#93c5fd"
                strokeWidth="1.25"
                animate={{ scale: [0.6, 1.35], opacity: [0.65, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            <circle cx="232" cy="14" r="4.5" fill="#faf6eb" />
          </svg>

          <div className="space-y-1 font-mono text-xs">
            <div className="flex justify-between text-white/75">
              <span>Investor &amp; Bank Accounts</span>
              <span className="text-sky-300">Synced</span>
            </div>
            <div className="flex justify-between text-white/75">
              <span>Cross-IPO Balances</span>
              <span className="text-white">Settled</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/65">
        <span>Firebase Auth + Firestore batched settlement tracker</span>
        <span className="font-mono">02 / IPO PORTFOLIO</span>
      </div>
    </div>
  );
}

const LEARNOPS_ROLES = [
  {
    id: "student",
    label: "Student",
    scope: "Submit assignments, view grades & course alerts",
    metrics: ["Active Courses", "Upcoming Deadlines", "Grade History"],
  },
  {
    id: "professor",
    label: "Professor",
    scope: "Import CSV rosters, publish tasks & grade submissions",
    metrics: ["CSV Roster Sync", "Grading Queue", "Class Notifications"],
  },
  {
    id: "hod",
    label: "Dept Head",
    scope: "Monitor department coursework & grading turnaround",
    metrics: ["Faculty Overview", "Course Progress", "Audit Activity"],
  },
  {
    id: "admin",
    label: "Admin",
    scope: "Manage permissions, institution rosters & audit logs",
    metrics: ["Role Matrix", "Global Rosters", "Full Audit Logs"],
  },
] as const;

function LearnOpsPreview({ interactive }: { interactive: boolean }) {
  const uid = useId();
  const prefersReduced = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(1);
  const current = LEARNOPS_ROLES[roleIdx];

  return (
    <div className="flex h-full flex-col justify-between gap-4 p-5 text-[#faf6eb] sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-3.5">
        <div className="flex items-center gap-2.5">
          <HugeiconsIcon
            icon={LockIcon}
            size={16}
            strokeWidth={1.75}
            className="text-purple-300"
            aria-hidden="true"
          />
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/85">
            LearnOps · Academic ERP
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-300/35 bg-purple-300/10 px-2.5 py-0.5 font-mono text-xs text-purple-200">
          <HugeiconsIcon icon={FileSpreadsheetIcon} size={12} strokeWidth={1.75} aria-hidden="true" />
          CSV Roster Ready
        </span>
      </div>

      <div className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <span className="font-mono text-[0.7rem] uppercase tracking-wider text-white/65">
            Permission Scope Switcher
          </span>
          <div className="flex flex-wrap gap-1.5">
            {LEARNOPS_ROLES.map((role, idx) =>
              interactive ? (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setRoleIdx(idx)}
                  className={`relative z-10 rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                    roleIdx === idx
                      ? "font-semibold text-[#221530]"
                      : "border border-white/15 text-white/75 hover:border-white/35"
                  }`}
                >
                  {roleIdx === idx && (
                    <m.span
                      layoutId={`${uid}-role`}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-purple-300"
                    />
                  )}
                  {role.label}
                </button>
              ) : (
                <span
                  key={role.id}
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[0.7rem] ${
                    idx === 1
                      ? "bg-purple-300 text-[#221530] font-semibold"
                      : "border border-white/15 text-white/70"
                  }`}
                >
                  {role.label}
                </span>
              )
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={current.id}
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-medium text-white">{current.scope}</p>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {current.metrics.map((metric, idx) => (
                <m.div
                  key={metric}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-lg border border-white/10 bg-black/25 p-3"
                >
                  <p className="font-mono text-[0.65rem] uppercase text-purple-200/80">
                    Module
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">{metric}</p>
                </m.div>
              ))}
            </div>
          </m.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/65">
        <span>Dashboards, notifications &amp; audit logs scoped by role</span>
        <span className="font-mono">03 / ACADEMIC ERP</span>
      </div>
    </div>
  );
}

const GIFT_PROFILES = [
  {
    id: "reader",
    label: "Coffee & Reading",
    collection: "Saved Weekend Picks",
    ideas: [
      "Ceramic Pour-Over Dripper",
      "Annotated Hardcover Anthology",
      "Warm Brass Reading Lamp",
    ],
  },
  {
    id: "builder",
    label: "Desk & Coding",
    collection: "Workspace Upgrades",
    ideas: [
      "Low-Profile Keycap Set",
      "Walnut Desk Wrist Rest",
      "Programmable Macro Pad",
    ],
  },
] as const;

function PresentPerfectPreview({ interactive }: { interactive: boolean }) {
  const uid = useId();
  const prefersReduced = useReducedMotion();
  const [profileIdx, setProfileIdx] = useState(0);
  const current = GIFT_PROFILES[profileIdx];

  return (
    <div className="flex h-full flex-col justify-between gap-4 p-5 text-[#faf6eb] sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-3.5">
        <div className="flex items-center gap-2.5">
          <HugeiconsIcon
            icon={SparklesIcon}
            size={16}
            strokeWidth={1.75}
            className="text-amber-300"
            aria-hidden="true"
          />
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/85">
            Present Perfect · AI Gift Finder
          </span>
        </div>
        {interactive ? (
          <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/25 p-0.5">
            {GIFT_PROFILES.map((profile, idx) => {
              const selected = profileIdx === idx;
              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => setProfileIdx(idx)}
                  className={`relative z-10 rounded-full px-2.5 py-1 font-mono text-[0.7rem] transition-colors ${
                    selected
                      ? "font-semibold text-[#2b1812]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {selected && (
                    <m.span
                      layoutId={`${uid}-profile`}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-amber-300"
                    />
                  )}
                  {profile.label}
                </button>
              );
            })}
          </div>
        ) : (
          <span className="rounded-full border border-amber-300/35 bg-amber-300/10 px-2.5 py-0.5 font-mono text-xs text-amber-200">
            Recipient Profiles + Collections
          </span>
        )}
      </div>

      <AnimatePresence mode="wait">
        <m.div
          key={current.id}
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-3 md:grid-cols-12 md:gap-4"
        >
          <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-4 md:col-span-5">
            <div>
              <p className="font-mono text-[0.65rem] uppercase tracking-wider text-white/60">
                Recipient Profile
              </p>
              <p className="mt-1.5 font-serif text-xl italic text-amber-200">
                {current.label}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/10 bg-black/25 px-3 py-2 text-xs text-white/80">
              <HugeiconsIcon
                icon={Layers01Icon}
                size={14}
                strokeWidth={1.75}
                className="text-amber-300"
                aria-hidden="true"
              />
              <span>Collection: {current.collection}</span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-black/25 p-4 md:col-span-7">
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-white/60">
              Generative AI Gift Suggestions
            </p>
            <div className="my-2.5 space-y-2">
              {current.ideas.map((idea, idx) => (
                <m.div
                  key={idea}
                  initial={prefersReduced ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: idx * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm"
                >
                  <span className="inline-flex items-center gap-2">
                    <HugeiconsIcon
                      icon={GiftIcon}
                      size={14}
                      strokeWidth={1.75}
                      className="text-amber-300"
                      aria-hidden="true"
                    />
                    {idea}
                  </span>
                  <span className="font-mono text-[0.65rem] text-amber-200">
                    Saved
                  </span>
                </m.div>
              ))}
            </div>
          </div>
        </m.div>
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/65">
        <span>Sign in, model recipient preferences &amp; curate collections</span>
        <span className="font-mono">04 / GENERATIVE AI</span>
      </div>
    </div>
  );
}

export function ProjectStage({
  project,
  interactive = false,
  xray = false,
  enableViewTransition = true,
  className = "",
}: {
  project: ProjectCaseStudy;
  interactive?: boolean;
  xray?: boolean;
  enableViewTransition?: boolean;
  className?: string;
}) {
  const renderScene = () => {
    switch (project.slug) {
      case "369-tradedesk":
        return <TradeDeskPreview interactive={interactive} />;
      case "ipolog":
        return <IpoLogPreview interactive={interactive} />;
      case "learnops":
        return <LearnOpsPreview interactive={interactive} />;
      case "present-perfect":
        return <PresentPerfectPreview interactive={interactive} />;
    }
  };

  const inner = (
    <div
      data-surface="dark"
      style={{ backgroundColor: project.heroColor }}
      className={`relative w-full overflow-hidden border border-white/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:aspect-[16/9] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(255,255,255,0.14), transparent 48%)",
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{renderScene()}</div>

      <AnimatePresence>
        {xray && <XRayOverlay specs={project.xraySpecs} />}
      </AnimatePresence>
    </div>
  );

  if (!enableViewTransition) {
    return inner;
  }

  return (
    <ViewTransition
      name={`project-stage-${project.slug}`}
      share="morph"
      default="none"
    >
      {inner}
    </ViewTransition>
  );
}
