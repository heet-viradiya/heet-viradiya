"use client";

import { useId, useRef, useState } from "react";
import {
  CONTACT_TOPICS,
  PROFILE,
  type ContactTopic,
} from "@/data/portfolio";
import { getIntro } from "@/data/intros";
import { useReader } from "@/lib/reader-store";
import { READER_OPTION, pill } from "@/lib/styles";

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
type SendState =
  | { status: "idle" | "sending" | "sent" }
  | { status: "failed"; message: string; emailDraftHref?: string };

const FIELD_NAMES: FieldName[] = ["name", "email", "message"];

function getFieldError(field: FieldName, value: string): string | undefined {
  const text = value.trim();
  switch (field) {
    case "name":
      return text.length < 2 ? "Enter your name." : undefined;
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)
        ? undefined
        : "Enter an email address like name@example.com.";
    case "message":
      return text.length < 10
        ? "Write at least 10 characters so I know how to help."
        : undefined;
  }
}

function buildEmailDraft(
  values: Record<FieldName, string>,
  topic: ContactTopic
): string {
  const subject = encodeURIComponent(`${topic}: message from ${values.name}`);
  const body = encodeURIComponent(
    `${values.message}\n\n${values.name}\n${values.email}`
  );
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}

/** Starts on the topic that suits the kind of visitor chosen in the introduction. */
export function ContactForm() {
  const suggestedTopic = getIntro(useReader()).topic;
  const [chosenTopic, setChosenTopic] = useState<ContactTopic>();
  const activeTopic = chosenTopic ?? suggestedTopic;
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sendState, setSendState] = useState<SendState>({ status: "idle" });

  const validateField = (field: FieldName, value: string) => {
    const error = getFieldError(field, value);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  /** Clears an error as soon as the entry becomes valid. */
  const recheckField = (field: FieldName, value: string) => {
    if (errors[field]) validateField(field, value);
    if (sendState.status === "sent") setSendState({ status: "idle" });
  };

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form || sendState.status === "sending") return;

    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const values = {
      name: read("name"),
      email: read("email"),
      message: read("message"),
    };
    const topic = read("topic") as ContactTopic;

    const nextErrors: FieldErrors = {};
    for (const field of FIELD_NAMES) {
      const error = getFieldError(field, values[field]);
      if (error) nextErrors[field] = error;
    }
    setErrors(nextErrors);

    const firstInvalid = FIELD_NAMES.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setSendState({ status: "idle" });
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setSendState({ status: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          subject: topic,
          company: read("company"),
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (response.ok && result?.ok) {
        form.reset();
        setSendState({ status: "sent" });
        return;
      }
      if (response.status === 400 && result?.error) {
        setSendState({ status: "failed", message: result.error });
        return;
      }
    } catch {
      // Handled below together with server failures.
    }
    setSendState({
      status: "failed",
      message:
        "Your message was not sent. Open it in your email app to send it from there.",
      emailDraftHref: buildEmailDraft(values, topic),
    });
  };

  const isSending = sendState.status === "sending";

  return (
      <form
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
        aria-label={`Message ${PROFILE.name}`}
        className="space-y-10"
      >
        {/* Hidden from people; automated senders tend to fill it in. */}
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <fieldset>
          <legend>What is it about?</legend>
          <div className="flex flex-wrap gap-x-5">
            {CONTACT_TOPICS.map((topic) => (
              <label
                key={topic}
                className={`${READER_OPTION} text-mid`}
              >
                <input
                  type="radio"
                  name="topic"
                  value={topic}
                  checked={topic === activeTopic}
                  onChange={() => setChosenTopic(topic)}
                  className="sr-only"
                />
                {topic}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2">
          <Field
            label="Your name"
            name="name"
            autoComplete="name"
            error={errors.name}
            onValidate={validateField}
            onRecheck={recheckField}
          />
          <Field
            label="Your email"
            name="email"
            type="email"
            autoComplete="email"
            error={errors.email}
            onValidate={validateField}
            onRecheck={recheckField}
          />
        </div>
        <Field
          label="Your message"
          hint="For a project, mention what you need and when you need it."
          name="message"
          multiline
          error={errors.message}
          onValidate={validateField}
          onRecheck={recheckField}
        />

        <button
          type="submit"
          disabled={isSending}
          className={pill("solid")}
        >
          {isSending ? "Sending…" : "Send message"}
        </button>

        <div role="status" aria-live="polite">
          {sendState.status === "sent" && (
            <p className="text-mid motion-safe:animate-appear">
              Message sent. I will reply to the email address you gave.
            </p>
          )}
          {sendState.status === "failed" && (
            <div className="space-y-2 text-mid motion-safe:animate-appear">
              <p>{sendState.message}</p>
              {sendState.emailDraftHref && (
                <a
                  href={sendState.emailDraftHref}
                  className="inline-flex min-h-8 items-center underline underline-offset-4"
                >
                  Open in email app
                </a>
              )}
            </div>
          )}
        </div>
      </form>
  );
}

function Field({
  label,
  name,
  hint,
  error,
  multiline = false,
  type = "text",
  autoComplete,
  onValidate,
  onRecheck,
}: {
  label: string;
  name: FieldName;
  hint?: string;
  error?: string;
  multiline?: boolean;
  type?: "text" | "email";
  autoComplete?: string;
  onValidate: (field: FieldName, value: string) => void;
  onRecheck: (field: FieldName, value: string) => void;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy =
    [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;

  const shared = {
    id,
    name,
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    onBlur: (
      event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      // Leaving an untouched field is not a mistake.
      if (event.target.value) onValidate(name, event.target.value);
    },
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => onRecheck(name, event.target.value),
    // A second line draws itself along the bottom while the field is in use.
    className:
      "block w-full border-b border-control bg-[linear-gradient(var(--foreground),var(--foreground))] bg-size-[0_2px] bg-position-[0_100%] bg-no-repeat py-2 text-[1.375rem] leading-normal transition-[border-color,background-size] duration-450 ease-settle hover:border-foreground focus-visible:bg-size-[100%_2px] focus-visible:outline-none aria-invalid:border-foreground forced-colors:border-2",
  };

  return (
    <div>
      <label htmlFor={id}>
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-muted">
          {hint}
        </p>
      )}
      {multiline ? (
        <textarea
          {...shared}
          rows={4}
          maxLength={4000}
          className={`${shared.className} field-sizing-content min-h-24 resize-y`}
        />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} />
      )}
      {error && (
        <p id={errorId} className="mt-1.5 motion-safe:animate-appear">
          {error}
        </p>
      )}
    </div>
  );
}
