"use client";

import { createContext, useCallback, useContext, useId, useRef, useState, type FormEvent } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { academy, branches } from "@/data/academy";
import { programmeOptions } from "@/data/courses";
import { buildEnquiryMessage, normaliseIndianMobile, whatsappUrl } from "@/lib/enquiry";

type OpenEnquiry = (programme?: string) => void;
const EnquiryContext = createContext<OpenEnquiry>(() => {});
export const useEnquiry = () => useContext(EnquiryContext);

type Errors = Partial<Record<"name" | "phone" | "programme", string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  if (name.length < 2) errors.name = "Please enter the parent or guardian's name.";
  if (!normaliseIndianMobile(String(data.get("phone") ?? "")))
    errors.phone = "Enter a valid 10-digit Indian mobile number, e.g. 98765 43210.";
  if (!data.get("programme")) errors.programme = "Please choose a class or programme.";
  return errors;
}

/** Provides `useEnquiry()` everywhere and renders one shared, accessible enquiry dialog. */
export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [programme, setProgramme] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const id = useId();

  const open = useCallback<OpenEnquiry>((p) => {
    setProgramme(p ? (programmeOptions.find((o) => o.startsWith(p)) ?? "") : "");
    setErrors({});
    setTouched(false);
    dialogRef.current?.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next = validate(data);
    setErrors(next);
    setTouched(true);
    const first = Object.keys(next)[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const text = buildEnquiryMessage({
      name: String(data.get("name")),
      phone: normaliseIndianMobile(String(data.get("phone")))!,
      programme: String(data.get("programme")),
      board: String(data.get("board") || "") || undefined,
      branch: String(data.get("branch") || "") || undefined,
      message: String(data.get("message") || ""),
    });
    // Opens WhatsApp with the message prefilled; the parent reviews and sends it themselves.
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  }

  const revalidate = () => touched && formRef.current && setErrors(validate(new FormData(formRef.current)));
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${id}-${k}-error`} className="mt-1.5 text-sm font-medium text-red-700">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Errors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${id}-${k}-error` : undefined,
  });

  return (
    <EnquiryContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-title`}
        className="dialog inset-0 h-dvh w-full overflow-y-auto [&[open]]:flex items-end justify-center sm:items-center sm:p-6"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="dialog-panel relative w-full max-w-xl overflow-hidden rounded-t-[2rem] bg-white shadow-lift sm:rounded-[2rem]">
          <div className="relative bg-brand px-6 pt-7 pb-6 text-white sm:px-8">
            <svg className="absolute -top-10 -right-10 h-48 w-48 text-white/10" viewBox="0 0 100 100" aria-hidden="true">
              <ellipse cx="50" cy="50" rx="46" ry="22" transform="rotate(-24 50 50)" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="88" cy="31" r="4" fill="var(--color-gold)" />
            </svg>
            <p className="font-hand text-xl text-gold">Admissions enquiry</p>
            <h2 id={`${id}-title`} className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
              Let&apos;s Find the Right Course
            </h2>
            <p className="mt-2 max-w-sm text-sm text-white/80">
              Share a few details and continue the conversation on WhatsApp. Nothing is stored on this website.
            </p>
            <button
              type="button"
              onClick={close}
              className="on-dark absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              aria-label="Close enquiry form"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <form ref={formRef} noValidate onSubmit={onSubmit} onChange={revalidate} className="grid gap-4 px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:grid-cols-2 sm:px-8 sm:pb-8">
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-semibold text-ink">
                Parent or Guardian Name <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <input id={`${id}-name`} name="name" autoComplete="name" required className="field" {...a11y("name")} />
              {err("name")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-phone`} className="mb-1.5 block text-sm font-semibold text-ink">
                Contact Number <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" required className="field" {...a11y("phone")} />
              {err("phone")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-programme`} className="mb-1.5 block text-sm font-semibold text-ink">
                Class or Programme <span className="text-red-700" aria-hidden="true">*</span>
              </label>
              <select id={`${id}-programme`} name="programme" required className="field" value={programme} onChange={(e) => setProgramme(e.target.value)} {...a11y("programme")}>
                <option value="">Select a programme</option>
                {programmeOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              {err("programme")}
            </div>
            <div>
              <label htmlFor={`${id}-board`} className="mb-1.5 block text-sm font-semibold text-ink">
                Preferred Board <span className="font-normal text-muted">(optional)</span>
              </label>
              <select id={`${id}-board`} name="board" className="field" defaultValue="">
                <option value="">No preference</option>
                {academy.boards.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${id}-branch`} className="mb-1.5 block text-sm font-semibold text-ink">
                Preferred Branch <span className="font-normal text-muted">(optional)</span>
              </label>
              <select id={`${id}-branch`} name="branch" className="field" defaultValue="">
                <option value="">No preference</option>
                {branches.map((b) => (
                  <option key={b.id}>{`${b.name}, ${b.area}`}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-message`} className="mb-1.5 block text-sm font-semibold text-ink">
                Message <span className="font-normal text-muted">(optional)</span>
              </label>
              <textarea id={`${id}-message`} name="message" rows={3} className="field resize-none" placeholder="e.g. Class 9, CBSE, English medium" />
            </div>

            <div className="mt-1 flex flex-col gap-3 sm:col-span-2 sm:flex-row">
              <button type="submit" className="btn btn-gold flex-1">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Continue on WhatsApp
              </button>
              <a href={academy.phone.tel} className="btn btn-ghost">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call instead
              </a>
            </div>
            <p className="text-xs leading-relaxed text-muted sm:col-span-2">
              WhatsApp opens with your message ready to review. It is only sent when you tap send. {academy.batchNote}
            </p>
          </form>
        </div>
      </dialog>
    </EnquiryContext.Provider>
  );
}

/** Small client button that opens the enquiry dialog (usable from server components). */
export function EnquireButton({ programme, className = "btn btn-gold", children }: { programme?: string; className?: string; children: React.ReactNode }) {
  const open = useEnquiry();
  return (
    <button type="button" className={className} onClick={() => open(programme)}>
      {children}
    </button>
  );
}
