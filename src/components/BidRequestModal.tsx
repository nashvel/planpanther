import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, FileUp, Loader2, Phone, X } from 'lucide-react';
import { FLOOR_FINISH_CHIPS } from '../data/planpantherData';

interface QuoteFormProps {
  initialMode: 'sourcing' | 'project';
}

export function BidRequestModal({ initialMode }: QuoteFormProps) {
  const [mode, setMode] = useState<'sourcing' | 'project'>(initialMode);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [territory, setTerritory] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'Carpet tile',
    'Luxury vinyl tile (LVT)',
  ]);
  const [attachedFileName, setAttachedFileName] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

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
      setError('Please enter your name and company.');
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
      setError('Please select at least one floor finish in scope.');
      return;
    }

    setIsSending(true);
    window.setTimeout(() => {
      const refNumber = `PP-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedRef(refNumber);
      setIsSending(false);
    }, 550);
  };

  if (submittedRef) {
    return (
      <div className="bg-card text-foreground shadow-sheet rounded-lg p-6 sm:p-8 flex flex-col gap-6">
        <div>
          <p className="eyebrow text-primary">Reference #{submittedRef}</p>
          <h3 className="mt-3 display text-4xl sm:text-5xl text-foreground">
            Request received
          </h3>
          <p className="mt-3 text-base text-muted-foreground leading-relaxed">
            Thanks, <strong className="text-foreground">{name}</strong>. We&apos;ve logged
            your {mode === 'sourcing' ? 'project sourcing' : 'project takeoff'} request for{' '}
            <strong className="text-foreground">{company}</strong> and will follow up at{' '}
            <span className="font-mono text-sm text-foreground">{email}</span> shortly.
          </p>
        </div>

        <div className="border-t border-border pt-5 flex flex-wrap items-center justify-between gap-4">
          <a
            href="tel:+19162497668"
            className="inline-flex items-center gap-2 font-mono tabular-nums text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            <Phone className="size-4 text-primary" aria-hidden="true" />
            Need it sooner? (916) 249-7668
          </a>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="text-sm font-semibold text-primary hover:underline cursor-pointer"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-card text-foreground shadow-sheet rounded-lg p-6 sm:p-8 flex flex-col gap-6"
    >
      {/* Request Type Radiogroup */}
      <fieldset className="flex flex-col gap-2.5">
        <legend className="text-sm font-medium text-foreground">
          How can we help? <span className="text-primary">*</span>
        </legend>
        <div
          role="radiogroup"
          aria-label="Request type"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <button
            type="button"
            role="radio"
            aria-checked={mode === 'sourcing'}
            onClick={() => setMode('sourcing')}
            className={`text-left rounded-md border p-4 transition-colors cursor-pointer ${
              mode === 'sourcing'
                ? 'border-primary bg-accent/50'
                : 'border-input bg-card hover:bg-accent/30'
            }`}
          >
            <span className="block text-sm font-semibold text-foreground">
              Find projects for me
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Ongoing sourcing, specs &amp; takeoffs in your radius
            </span>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={mode === 'project'}
            onClick={() => setMode('project')}
            className={`text-left rounded-md border p-4 transition-colors cursor-pointer ${
              mode === 'project'
                ? 'border-primary bg-accent/50'
                : 'border-input bg-card hover:bg-accent/30'
            }`}
          >
            <span className="block text-sm font-semibold text-foreground">
              I have a project
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Send drawings or an invite for a single takeoff
            </span>
          </button>
        </div>
      </fieldset>

      {/* Contact Fields (2-column grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-name" className="text-sm font-medium text-foreground">
            Your name <span className="text-primary">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jordan Alvarez"
            className="h-11 px-3 rounded-md border border-input bg-card text-base text-foreground placeholder:text-muted-foreground/70"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-company" className="text-sm font-medium text-foreground">
            Company <span className="text-primary">*</span>
          </label>
          <input
            id="quote-company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Pacific Commercial Flooring"
            className="h-11 px-3 rounded-md border border-input bg-card text-base text-foreground placeholder:text-muted-foreground/70"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-email" className="text-sm font-medium text-foreground">
            Work email <span className="text-primary">*</span>
          </label>
          <input
            id="quote-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="estimating@company.com"
            className="h-11 px-3 rounded-md border border-input bg-card text-base text-foreground placeholder:text-muted-foreground/70"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="quote-phone" className="text-sm font-medium text-foreground">
            Phone <span className="text-primary">*</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(916) 555-0148"
            className="h-11 px-3 rounded-md border border-input bg-card font-mono tabular-nums text-sm text-foreground placeholder:text-muted-foreground/70"
          />
        </div>
      </div>

      {/* Territory / Project Notes */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="quote-territory" className="text-sm font-medium text-foreground">
          {mode === 'sourcing' ? 'Preferred territory / mile radius' : 'Project name & bid due date'}
        </label>
        <input
          id="quote-territory"
          type="text"
          value={territory}
          onChange={(e) => setTerritory(e.target.value)}
          placeholder={
            mode === 'sourcing'
              ? 'e.g. Bay Area & Sacramento, 75-mile radius'
              : 'e.g. Meridian MOB — bids due Thu 2:00 PM'
          }
          className="h-11 px-3 rounded-md border border-input bg-card text-base text-foreground placeholder:text-muted-foreground/70"
        />
      </div>

      {/* Scope Toggle Chips */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-foreground">
          Floor finishes in scope <span className="text-primary">*</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {FLOOR_FINISH_CHIPS.map((finish) => {
            const active = selectedScopes.includes(finish);
            return (
              <button
                key={finish}
                type="button"
                aria-pressed={active}
                onClick={() => toggleScope(finish)}
                className={`rounded-sm border px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-foreground text-background border-foreground'
                    : 'bg-background text-foreground border-border hover:bg-accent'
                }`}
              >
                {finish}
              </button>
            );
          })}
        </div>
      </div>

      {/* File Upload Drop Button */}
      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">Plans or spec sheet</span>
        {attachedFileName ? (
          <div className="flex items-center justify-between gap-3 rounded-md border border-input bg-background px-3.5 py-2.5 text-sm">
            <span className="font-mono text-xs text-foreground truncate">
              {attachedFileName}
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
          <label
            htmlFor="quote-file"
            className="flex flex-col sm:flex-row items-center justify-center gap-2.5 rounded-md border border-dashed border-input bg-background px-4 py-4 text-center hover:border-primary hover:bg-accent/40 transition-colors cursor-pointer"
          >
            <FileUp className="size-5 text-primary shrink-0" aria-hidden="true" />
            <span className="text-sm text-muted-foreground">
              Optional · PDF, PNG, JPG or ZIP, up to 25 MB
            </span>
            <input
              id="quote-file"
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.zip"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                setAttachedFileName(file ? file.name : '');
              }}
            />
          </label>
        )}
      </div>

      {/* Optional Notes */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="quote-notes" className="text-sm font-medium text-foreground">
          Notes
        </label>
        <textarea
          id="quote-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Plan room link, minimum SF size, or addendum notes..."
          className="px-3 py-2.5 rounded-md border border-input bg-card text-base text-foreground placeholder:text-muted-foreground/70 resize-none"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      {/* Full-width h-12 Primary Submit Button */}
      <button
        type="submit"
        disabled={isSending}
        className="h-12 w-full inline-flex items-center justify-center gap-2 rounded-md bg-primary text-primary-foreground text-base font-semibold hover:opacity-92 transition-opacity disabled:opacity-60 cursor-pointer"
      >
        {isSending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            {mode === 'sourcing' ? 'Tell us what you bid' : 'Start a project'}
            <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
