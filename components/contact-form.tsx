"use client";

import { useSearchParams } from "next/navigation";
import { useId, useRef, useState } from "react";
import {
  CONTACT_TOPICS,
  PROFILE,
  type ContactTopic,
} from "@/data/portfolio";
import { ButtonLink, buttonClasses } from "./button-link";
import { CopyEmailButton } from "./copy-email-button";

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

/** Picks the topic from links such as /contact?topic=Internship. */
export function ContactFormFromLink() {
  const requested = useSearchParams().get("topic");
  return (
    <ContactForm
      initialTopic={CONTACT_TOPICS.find((topic) => topic === requested)}
    />
  );
}

export function ContactForm({
  initialTopic = CONTACT_TOPICS[0],
}: {
  initialTopic?: ContactTopic;
}) {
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
    <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
      <form
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
        aria-label={`Message ${PROFILE.name}`}
        className="space-y-7 lg:col-span-7"
      >
        {/* Hidden from people; automated senders tend to fill it in. */}
        <div aria-hidden="true" className="visually-hidden">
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
          <legend className="font-medium">What is it about?</legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {CONTACT_TOPICS.map((topic) => (
              <label
                key={topic}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-border-control px-4 text-[0.9375rem] transition-colors hover:bg-surface has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-[2.5px] has-focus-visible:outline-offset-3 has-focus-visible:outline-accent"
              >
                <input
                  type="radio"
                  name="topic"
                  value={topic}
                  defaultChecked={topic === initialTopic}
                  className="sr-only"
                />
                {topic}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-7 sm:grid-cols-2">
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
          className={buttonClasses(
            "solid",
            "min-h-12 px-7 disabled:cursor-wait disabled:opacity-70"
          )}
        >
          {isSending ? "Sending…" : "Send message"}
        </button>

        <div role="status" aria-live="polite">
          {sendState.status === "sent" && (
            <p className="rounded-xl border border-success/40 bg-success/10 px-4 py-3">
              Message sent. I will reply to the email address you gave.
            </p>
          )}
          {sendState.status === "failed" && (
            <div className="space-y-3 rounded-xl border border-error/40 bg-error-bg px-4 py-3.5">
              <p>{sendState.message}</p>
              {sendState.emailDraftHref && (
                <a
                  href={sendState.emailDraftHref}
                  className={buttonClasses("outline")}
                >
                  Open in email app
                </a>
              )}
            </div>
          )}
        </div>
      </form>

      <aside aria-label="Other ways to reach me" className="lg:col-span-5">
        <h2 className="text-2xl">Prefer to write directly?</h2>
        <dl className="mt-5 space-y-4">
          <div>
            <dt className="text-sm text-muted">Email</dt>
            <dd>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-11 items-center text-lg break-all underline decoration-1 underline-offset-4 hover:text-accent"
              >
                {PROFILE.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Phone</dt>
            <dd>
              <a
                href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
                className="inline-flex min-h-11 items-center text-lg underline decoration-1 underline-offset-4 hover:text-accent"
              >
                {PROFILE.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Location</dt>
            <dd className="mt-1 text-lg">{PROFILE.location}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <CopyEmailButton />
          <ButtonLink href={PROFILE.linkedin} variant="outline">
            LinkedIn
          </ButtonLink>
          <ButtonLink href={PROFILE.github} variant="outline">
            GitHub
          </ButtonLink>
        </div>
      </aside>
    </div>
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
    className: "form-control",
  };

  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="mt-0.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {multiline ? (
        <textarea {...shared} rows={7} maxLength={4000} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} />
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
