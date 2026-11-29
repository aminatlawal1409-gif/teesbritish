import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { programmes } from "@/data/programmes";
import { Button } from "@/components/common/Button";
import { cn } from "@/utils/cn";

interface InquiryFormProps {
  /** Controls the optional "Programme of interest" select visibility. */
  showProgramme?: boolean;
  className?: string;
}

const fieldBase =
  "w-full rounded-2xl border border-navy/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 transition-colors focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20";

export function InquiryForm({ showProgramme = true, className }: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No backend wired — demonstrate success state. Replace with API call.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className={cn("flex flex-col items-center justify-center gap-4 rounded-3xl border border-navy/[0.06] bg-white p-10 text-center shadow-card", className)}>
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="text-xl font-bold text-ink">Thank you for your enquiry</h3>
        <p className="max-w-sm text-sm text-ink-soft">
          We have received your details. A member of our admissions team will be in touch shortly.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
          Submit another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("rounded-3xl border border-navy/[0.06] bg-white p-6 shadow-card sm:p-8", className)} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="if-first" className="text-sm font-semibold text-ink">First name *</label>
          <input id="if-first" name="firstName" required autoComplete="given-name" className={fieldBase} placeholder="Jane" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="if-last" className="text-sm font-semibold text-ink">Last name *</label>
          <input id="if-last" name="lastName" required autoComplete="family-name" className={fieldBase} placeholder="Doe" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="if-email" className="text-sm font-semibold text-ink">Email *</label>
          <input id="if-email" name="email" type="email" required autoComplete="email" className={fieldBase} placeholder="jane@example.com" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="if-phone" className="text-sm font-semibold text-ink">Phone</label>
          <input id="if-phone" name="phone" type="tel" autoComplete="tel" className={fieldBase} placeholder="+00 000 000 0000" />
        </div>
      </div>

      {showProgramme && (
        <div className="mt-4 flex flex-col gap-1.5">
          <label htmlFor="if-programme" className="text-sm font-semibold text-ink">Programme of interest</label>
          <select id="if-programme" name="programme" className={fieldBase} defaultValue="">
            <option value="" disabled>Select a programme</option>
            {programmes.map((p) => (
              <option key={p.id} value={p.name}>{p.name} ({p.years})</option>
            ))}
          </select>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-1.5">
        <label htmlFor="if-message" className="text-sm font-semibold text-ink">Message *</label>
        <textarea id="if-message" name="message" required rows={4} className={cn(fieldBase, "resize-y")} placeholder="Tell us about your child and any questions you have…" />
      </div>

      <div className="mt-6">
        <Button type="submit" variant="primary" className="w-full sm:w-auto" iconRight={<Send className="h-4 w-4" />}>
          Submit Enquiry
        </Button>
        <p className="mt-3 text-xs text-ink-soft">
          By submitting, you agree to be contacted by our admissions team. We respect your privacy.
        </p>
      </div>
    </form>
  );
}
