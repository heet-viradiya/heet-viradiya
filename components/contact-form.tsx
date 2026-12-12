"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  AlertCircleIcon,
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  Call02Icon,
  Copy01Icon,
  File01Icon,
  Location01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { CustomSelect } from "./custom-select";
import { useToast } from "./toast-provider";

const SUBJECT_OPTIONS = [
  "Full-Stack Role",
  "Next.js Project",
  "Contract / Freelance",
  "General Inquiry",
] as const;

type SubjectOption = (typeof SUBJECT_OPTIONS)[number];

export function ContactForm() {
  const prefersReduced = useReducedMotion();
  const { showToast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const [subject, setSubject] = useState<SubjectOption>("Full-Stack Role");
  const [messageLength, setMessageLength] = useState(0);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<
    "idle" | "sending" | "sent" | "fallback" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [mailtoFallbackHref, setMailtoFallbackHref] = useState<string>("");
  const [liveErrorAnnouncement, setLiveErrorAnnouncement] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const nameId = useId();
  const nameErrorId = useId();
  const emailId = useId();
  const emailHintId = useId();
  const emailErrorId = useId();
  const subjectId = useId();
  const subjectLabelId = useId();
  const messageId = useId();
  const messageHintId = useId();
  const messageErrorId = useId();

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const controls = form.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement
    >("input:not([data-honeypot]), textarea");

    controls.forEach((control) => {
      if (!control.hasAttribute("aria-invalid")) {
        control.setAttribute("aria-invalid", "false");
      }
    });
  }, []);

  const syncControlAria = useCallback(
    (
      control: HTMLInputElement | HTMLTextAreaElement,
      announceOnInvalid: boolean
    ) => {
      const errorId = control.dataset.error;
      const supportsUserInvalid =
        typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");
      const isInvalid = supportsUserInvalid
        ? control.matches(":user-invalid")
        : !control.validity.valid;

      if (!supportsUserInvalid) {
        control.classList.toggle("user-invalid-fallback", isInvalid);
      }

      control.setAttribute("aria-invalid", isInvalid ? "true" : "false");

      if (errorId) {
        const baseIds = (control.getAttribute("aria-describedby") || "")
          .split(/\s+/)
          .filter((id) => id && id !== errorId);
        if (isInvalid) {
          baseIds.push(errorId);
        }
        if (baseIds.length) {
          control.setAttribute("aria-describedby", baseIds.join(" "));
        } else {
          control.removeAttribute("aria-describedby");
        }

        if (isInvalid && announceOnInvalid) {
          const errNode = document.getElementById(errorId);
          const labelNode = control.labels?.[0];
          const labelPrefix = labelNode?.textContent
            ? `${labelNode.textContent.trim()}: `
            : "";
          if (errNode?.textContent) {
            setLiveErrorAnnouncement("");
            window.setTimeout(() => {
              setLiveErrorAnnouncement(
                `${labelPrefix}${errNode.textContent?.trim() ?? ""}`
              );
            }, 350);
          }
        }
      }
    },
    []
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      showToast("Email copied", PROFILE.email);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setStatusMessage(`Email address: ${PROFILE.email}`);
    }
  };

  const handleCopyDraft = async () => {
    const nameVal = nameRef.current?.value.trim() || "Visitor";
    const emailVal = emailRef.current?.value.trim() || "";
    const messageVal = messageRef.current?.value.trim() || "";
    const formatted = `To: ${PROFILE.email}\nSubject: [${subject}] Message from ${nameVal}\nReply-to: ${emailVal}\n\n${messageVal}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      showToast("Formatted note copied", "Ready to paste in your email client");
      window.setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      setStatusMessage(`Copy manually: ${PROFILE.email}`);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState === "sending") return;

    const form = formRef.current;
    if (!form) return;

    const controls = [nameRef.current, emailRef.current, messageRef.current].filter(
      (el): el is HTMLInputElement | HTMLTextAreaElement => el !== null
    );

    let firstInvalid: HTMLInputElement | HTMLTextAreaElement | null = null;
    for (const control of controls) {
      if (!control.validity.valid) {
        control.classList.add("user-invalid-fallback");
        control.setAttribute("aria-invalid", "true");
        const errorId = control.dataset.error;
        if (errorId) {
          const baseIds = (control.getAttribute("aria-describedby") || "")
            .split(/\s+/)
            .filter((id) => id && id !== errorId);
          baseIds.push(errorId);
          control.setAttribute("aria-describedby", baseIds.join(" "));
        }
        if (!firstInvalid) firstInvalid = control;
      } else {
        control.classList.remove("user-invalid-fallback");
        control.setAttribute("aria-invalid", "false");
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      setSubmitState("error");
      setMailtoFallbackHref("");
      setStatusMessage("Please review the highlighted fields before sending.");
      return;
    }

    const nameVal = nameRef.current?.value.trim() ?? "";
    const emailVal = emailRef.current?.value.trim() ?? "";
    const messageVal = messageRef.current?.value.trim() ?? "";
    const honeypotVal = honeypotRef.current?.value ?? "";

    const mailtoSubject = encodeURIComponent(
      `[Portfolio: ${subject}] Message from ${nameVal}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${nameVal}\nReply-to: ${emailVal}\nTopic: ${subject}\n\n${messageVal}`
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setSubmitState("sending");
    setMailtoFallbackHref("");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameVal,
          email: emailVal,
          subject,
          message: messageVal,
          company: honeypotVal,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        fallback?: string;
        error?: string;
      } | null;

      if (response.ok && data?.ok) {
        form.reset();
        setSubject("Full-Stack Role");
        setMessageLength(0);
        for (const control of controls) {
          control.classList.remove("user-invalid-fallback");
          control.setAttribute("aria-invalid", "false");
          control.removeAttribute("aria-describedby");
        }
        setSubmitState("sent");
        setStatusMessage(
          `Message delivered directly to ${PROFILE.email}. Thanks for reaching out!`
        );
        return;
      }

      if (response.status === 400 && data?.error) {
        setSubmitState("error");
        setStatusMessage(data.error);
        return;
      }

      setSubmitState("fallback");
      setMailtoFallbackHref(mailtoHref);
      window.location.href = mailtoHref;
      setStatusMessage(
        data?.error
          ? `${data.error} Opened a pre-filled email draft to ${PROFILE.email} — or use the links below.`
          : `Opened a pre-filled email draft to ${PROFILE.email}. You can also copy the formatted note above.`
      );
    } catch {
      setSubmitState("fallback");
      setMailtoFallbackHref(mailtoHref);
      window.location.href = mailtoHref;
      setStatusMessage(
        `Network error reaching direct mail service. Opened a pre-filled email draft to ${PROFILE.email}.`
      );
    }
  };

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-label="Contact Heet Viradiya"
      className="grid gap-12 lg:grid-cols-12 lg:gap-16"
    >
      <div aria-live="polite" className="visually-hidden">
        {liveErrorAnnouncement}
      </div>

      {/* Honeypot field invisible to users and assistive technology */}
      <div aria-hidden="true" className="visually-hidden">
        <label htmlFor="contact-company">Company</label>
        <input
          ref={honeypotRef}
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          data-honeypot="true"
        />
      </div>

      {/* Left Column: Underlined architectural fields (Taxi Studio rhythm) */}
      <div className="space-y-8 lg:col-span-5">
        <div className="relative">
          <label
            htmlFor={nameId}
            className="block font-mono text-xs uppercase tracking-[0.16em] text-muted"
          >
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            ref={nameRef}
            id={nameId}
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            placeholder="Your full name"
            data-error={nameErrorId}
            onFocus={() => setFocusedField("name")}
            onBlur={(e) => {
              setFocusedField(null);
              syncControlAria(e.currentTarget, true);
            }}
            onInput={(e) => {
              if (submitState === "sent") setSubmitState("idle");
              syncControlAria(e.currentTarget, false);
            }}
            className="portfolio-field-control mt-1.5 w-full appearance-none border-b bg-transparent px-0.5 py-3 text-lg text-foreground placeholder:text-muted/55"
          />
          <m.span
            aria-hidden="true"
            animate={{ scaleX: focusedField === "name" ? 1 : 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none block h-[2px] w-full origin-left bg-accent"
          />
          <div id={nameErrorId} className="portfolio-field-error">
            <HugeiconsIcon icon={AlertCircleIcon} size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span>Please enter your name (at least 2 characters).</span>
          </div>
        </div>

        <div className="relative">
          <label
            htmlFor={emailId}
            className="block font-mono text-xs uppercase tracking-[0.16em] text-muted"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <span
            id={emailHintId}
            className="mt-1 block font-mono text-[0.75rem] text-muted"
          >
            Format: name@company.com
          </span>
          <input
            ref={emailRef}
            id={emailId}
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="name@company.com"
            aria-describedby={emailHintId}
            data-error={emailErrorId}
            onFocus={() => setFocusedField("email")}
            onBlur={(e) => {
              setFocusedField(null);
              syncControlAria(e.currentTarget, true);
            }}
            onInput={(e) => {
              if (submitState === "sent") setSubmitState("idle");
              syncControlAria(e.currentTarget, false);
            }}
            className="portfolio-field-control mt-1 w-full appearance-none border-b bg-transparent px-0.5 py-3 text-lg text-foreground placeholder:text-muted/55"
          />
          <m.span
            aria-hidden="true"
            animate={{ scaleX: focusedField === "email" ? 1 : 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none block h-[2px] w-full origin-left bg-accent"
          />
          <div id={emailErrorId} className="portfolio-field-error">
            <HugeiconsIcon icon={AlertCircleIcon} size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span>Enter a valid email address such as name@company.com.</span>
          </div>
        </div>

        <div>
          <label
            id={subjectLabelId}
            htmlFor={subjectId}
            className="block font-mono text-xs uppercase tracking-[0.16em] text-muted"
          >
            Subject
          </label>
          <CustomSelect
            id={subjectId}
            name="subject"
            labelId={subjectLabelId}
            value={subject}
            options={SUBJECT_OPTIONS}
            onChange={setSubject}
          />
        </div>

        <div className="space-y-4 border-t border-border pt-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                Direct Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-0.5 inline-block font-serif text-xl underline decoration-1 underline-offset-4 transition-colors hover:text-accent sm:text-2xl"
              >
                {PROFILE.email}
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor="COPY"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border-control px-3.5 py-1.5 font-mono text-xs transition-colors hover:bg-surface"
            >
              <AnimatePresence mode="wait">
                {copiedEmail ? (
                  <m.span
                    key="copied-email"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      size={14}
                      strokeWidth={1.75}
                      className="text-emerald-600"
                      aria-hidden="true"
                    />
                    Copied
                  </m.span>
                ) : (
                  <m.span
                    key="copy-email"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <HugeiconsIcon icon={Copy01Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
                    Copy
                  </m.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <a
              href="tel:+916355410801"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <HugeiconsIcon icon={Call02Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
              {PROFILE.phone}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={Location01Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1 text-xs font-medium transition-colors hover:bg-surface-elevated"
            >
              GitHub
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1 text-xs font-medium transition-colors hover:bg-surface-elevated"
            >
              LinkedIn
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1 text-xs font-medium transition-colors hover:bg-surface-elevated"
            >
              <HugeiconsIcon icon={File01Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
              Resume PDF
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Right Column: Sculpted rounded message container */}
      <div className="flex flex-col justify-between lg:col-span-7">
        <div className="flex flex-1 flex-col rounded-[1.75rem] border border-border bg-surface/55 p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label
              htmlFor={messageId}
              className="font-mono text-xs uppercase tracking-[0.16em] text-muted"
            >
              Enter message <span aria-hidden="true">*</span>
            </label>
            <span className="font-mono text-xs text-muted">
              {messageLength} chars
            </span>
          </div>

          <span
            id={messageHintId}
            className="mt-1.5 block text-sm text-muted"
          >
            Share role details, project scope, or timeline (minimum 10 characters).
          </span>

          <div className="relative mt-4 flex flex-1 flex-col">
            <textarea
              ref={messageRef}
              id={messageId}
              name="message"
              rows={8}
              required
              minLength={10}
              placeholder="Tell me about the product, system, or role you're hiring for..."
              aria-describedby={messageHintId}
              data-error={messageErrorId}
              onFocus={() => setFocusedField("message")}
              onBlur={(e) => {
                setFocusedField(null);
                syncControlAria(e.currentTarget, true);
              }}
              onInput={(e) => {
                if (submitState === "sent") setSubmitState("idle");
                setMessageLength(e.currentTarget.value.length);
                syncControlAria(e.currentTarget, false);
              }}
              className="portfolio-field-control flex-1 resize-y appearance-none rounded-2xl border border-border bg-surface-elevated p-4 text-base text-foreground placeholder:text-muted/55 focus:bg-surface-elevated sm:min-h-[240px]"
            />
            <m.span
              aria-hidden="true"
              animate={{ scaleX: focusedField === "message" ? 1 : 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none mx-4 -mt-[2px] block h-[2px] origin-left rounded-full bg-accent"
            />
          </div>

          <div id={messageErrorId} className="portfolio-field-error">
            <HugeiconsIcon icon={AlertCircleIcon} size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span>Please include at least 10 characters in your message.</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
            <m.button
              type="submit"
              disabled={submitState === "sending"}
              whileHover={
                prefersReduced || submitState === "sending"
                  ? undefined
                  : { y: -1.5 }
              }
              whileTap={
                prefersReduced || submitState === "sending"
                  ? undefined
                  : { scale: 0.97 }
              }
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-foreground py-2 pr-2.5 pl-6 text-sm font-semibold text-background transition-shadow hover:shadow-lg disabled:cursor-wait disabled:opacity-75"
            >
              <AnimatePresence mode="wait">
                {submitState === "sending" ? (
                  <m.span
                    key="submit-sending"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                  >
                    Sending...
                  </m.span>
                ) : submitState === "sent" ? (
                  <m.span
                    key="submit-sent"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                  >
                    Message Sent
                  </m.span>
                ) : (
                  <m.span
                    key="submit-idle"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                  >
                    Send Message
                  </m.span>
                )}
              </AnimatePresence>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:translate-x-0.5"
              >
                {submitState === "sent" ? (
                  <HugeiconsIcon
                    icon={Tick02Icon}
                    size={16}
                    strokeWidth={1.75}
                    className="text-emerald-600"
                    aria-hidden="true"
                  />
                ) : (
                  <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                )}
              </span>
            </m.button>

            <m.button
              type="button"
              onClick={handleCopyDraft}
              data-cursor="COPY"
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border-control px-4 py-1.5 font-mono text-xs transition-colors hover:bg-surface-elevated"
            >
              <AnimatePresence mode="wait">
                {copiedDraft ? (
                  <m.span
                    key="copied-draft"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-2"
                  >
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      size={14}
                      strokeWidth={1.75}
                      className="text-emerald-600"
                      aria-hidden="true"
                    />
                    Draft Copied
                  </m.span>
                ) : (
                  <m.span
                    key="copy-draft"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-2"
                  >
                    <HugeiconsIcon icon={Copy01Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
                    Copy Formatted Note
                  </m.span>
                )}
              </AnimatePresence>
            </m.button>
          </div>

          <AnimatePresence>
            {statusMessage && (
              <m.div
                key={submitState}
                role="status"
                aria-live="polite"
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm text-foreground ${
                  submitState === "sent"
                    ? "border-emerald-600/35 bg-emerald-500/8"
                    : submitState === "error"
                      ? "border-accent/40 bg-accent/8"
                      : "border-border bg-surface-elevated"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {submitState === "sent" ? (
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      size={18}
                      strokeWidth={1.75}
                      className="mt-0.5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                  ) : submitState === "error" ? (
                    <HugeiconsIcon
                      icon={AlertCircleIcon}
                      size={18}
                      strokeWidth={1.75}
                      className="mt-0.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span>{statusMessage}</span>
                </div>

                {mailtoFallbackHref && (
                  <a
                    href={mailtoFallbackHref}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border-control bg-background px-3.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-surface"
                  >
                    Open Email App
                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      size={13}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                )}
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}
