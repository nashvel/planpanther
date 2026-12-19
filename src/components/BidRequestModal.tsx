import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Loader2, UploadCloud, X } from 'lucide-react';
import { FORM_SCOPE_OPTIONS } from '../data/planpantherData';

interface QuoteFormProps {
  initialMode: 'sourcing' | 'project';
}

export function BidRequestModal({ initialMode }: QuoteFormProps) {
  const [mode, setMode] = useState<'sourcing' | 'project'>(initialMode);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'CPT-1 Carpet Tile',
    'LVT-1 Luxury Vinyl',
  ]);
  const [attachedFileName, setAttachedFileName] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((item) => item !== scope) : [...prev, scope]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !company.trim()) {
      setError('Please enter your full name and company.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    if (selectedScopes.length === 0) {
      setError('Please select at least one finish scope.');
      return;
    }

    setIsSending(true);
    window.setTimeout(() => {
      setIsSending(false);
      setSubmitted(true);
    }, 400);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-card text-foreground border border-border rounded-lg p-6 sm:p-8 shadow-sheet flex flex-col gap-6"
    >
      <div className="border-b border-border pb-4 flex items-center justify-between gap-2">
        <span className="eyebrow text-foreground">PROJECT INTAKE SHEET</span>
        <span className="eyebrow text-primary">DIV 09 // COMMERCIAL</span>
      </div>

      {/* 2 Request-Type Radio Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" role="radiogroup" aria-label="Request type">
        <button
          type="button"
          role="radio"
          aria-checked={mode === 'sourcing'}
          onClick={() => setMode('sourcing')}
          className={`text-left flex items-start gap-3 p-4 rounded-lg border transition-colors cursor-pointer ${
            mode === 'sourcing'
              ? 'border-primary bg-accent/40'
              : 'border-border bg-card hover:border-primary'
          }`}
        >
          <span
            className={`mt-1 size-4 rounded-full border flex items-center justify-center shrink-0 ${
              mode === 'sourcing' ? 'border-primary' : 'border-input'
            }`}
            aria-hidden="true"
          >
            {mode === 'sourcing' && <span className="size-2 rounded-full bg-primary" />}
          </span>
          <div>
            <span className="text-[15px] font-semibold text-foreground block">
              Find projects for me
            </span>
            <span className="text-sm text-muted-foreground">
              Source local commercial bids in my territory.
            </span>
          </div>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={mode === 'project'}
          onClick={() => setMode('project')}
          className={`text-left flex items-start gap-3 p-4 rounded-lg border transition-colors cursor-pointer ${
            mode === 'project'
              ? 'border-primary bg-accent/40'
              : 'border-border bg-card hover:border-primary'
          }`}
        >
          <span
            className={`mt-1 size-4 rounded-full border flex items-center justify-center shrink-0 ${
              mode === 'project' ? 'border-primary' : 'border-input'
            }`}
            aria-hidden="true"
          >
            {mode === 'project' && <span className="size-2 rounded-full bg-primary" />}
          </span>
          <div>
            <span className="text-[15px] font-semibold text-foreground block">
              I have a project
            </span>
            <span className="text-sm text-muted-foreground">
              Send drawings for a Division 09 takeoff.
            </span>
          </div>
        </button>
      </div>

      {/* 2-Column Contact Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="eyebrow text-muted-foreground">Full name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Marcus Vance"
            className="w-full rounded-md border border-border bg-card text-foreground text-base px-3.5 py-2.5 placeholder:text-muted-foreground/70 focus:border-primary"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="eyebrow text-muted-foreground">Company</span>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Sierra Commercial Flooring"
            className="w-full rounded-md border border-border bg-card text-foreground text-base px-3.5 py-2.5 placeholder:text-muted-foreground/70 focus:border-primary"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="eyebrow text-muted-foreground">Work email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="bids@sierracommercial.com"
            className="w-full rounded-md border border-border bg-card text-foreground text-base px-3.5 py-2.5 placeholder:text-muted-foreground/70 focus:border-primary"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="eyebrow text-muted-foreground">Phone</span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(916) 555-0148"
            className="w-full rounded-md border border-border bg-card text-foreground text-base px-3.5 py-2.5 placeholder:text-muted-foreground/70 focus:border-primary tabular-nums"
          />
        </label>
      </div>

      {/* Square Finish Scope Toggles */}
      <div>
        <span className="eyebrow text-muted-foreground block mb-2.5">
          FINISH SCOPE (SELECT ALL THAT APPLY)
        </span>
        <div className="flex flex-wrap gap-2">
          {FORM_SCOPE_OPTIONS.map((scope) => {
            const active = selectedScopes.includes(scope);
            return (
              <button
                key={scope}
                type="button"
                aria-pressed={active}
                onClick={() => toggleScope(scope)}
                className={`px-3 py-1.5 rounded-sm border font-mono text-[13px] transition-colors cursor-pointer ${
                  active
                    ? 'border-primary bg-accent text-accent-foreground'
                    : 'border-border bg-card text-foreground hover:border-primary'
                }`}
              >
                {scope}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dashed File Upload */}
      {attachedFileName ? (
        <div className="flex items-center justify-between gap-3 p-4 rounded-lg border border-primary bg-background">
          <span className="font-mono text-[13px] text-foreground truncate">
            Attached: {attachedFileName}
          </span>
          <button
            type="button"
            onClick={() => setAttachedFileName('')}
            aria-label="Remove attached file"
            className="inline-flex items-center justify-center size-7 rounded-sm text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer shrink-0"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center gap-1.5 p-6 rounded-lg border border-dashed border-border bg-background hover:border-primary cursor-pointer transition-colors text-center">
          <UploadCloud className="size-6 text-primary" aria-hidden="true" />
          <span className="text-[15px] font-semibold text-foreground">
            Drop architectural plans (PDF or ZIP) or click to browse
          </span>
          <span className="eyebrow text-muted-foreground">
            MAX 250 MB // SHEET A-101, FINISH SCHEDULES, SPECS
          </span>
          <input
            type="file"
            accept=".pdf,.zip"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              setAttachedFileName(file ? file.name : '');
            }}
          />
        </label>
      )}

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSending}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-60 cursor-pointer"
      >
        {isSending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span>Sending…</span>
          </>
        ) : (
          <>
            <span>Request Division 09 Takeoff</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </button>

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 rounded-lg border border-primary bg-accent text-accent-foreground text-sm flex items-center gap-2.5"
        >
          <CheckCircle2 className="size-4 text-primary shrink-0" aria-hidden="true" />
          <span>
            Intake received. A PlanPanther estimator will confirm scope and turnaround
            within 2 business hours.
          </span>
        </div>
      )}
    </form>
  );
}
