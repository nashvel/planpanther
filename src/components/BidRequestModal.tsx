import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CloseIcon,
  LoaderIcon,
  UploadCloudIcon,
} from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { trackFormSubmission } from '../lib/analytics';

const MAX_UPLOAD_BYTES = 250 * 1024 * 1024; // 250 MB
const ALLOWED_EXTENSIONS = ['.pdf', '.zip'];
const SUBMIT_COOLDOWN_MS = 10_000;

interface QuoteFormProps {
  initialMode: 'sourcing' | 'project';
  selectedProjectTitle?: string;
}

export function BidRequestModal({ initialMode, selectedProjectTitle }: QuoteFormProps) {
  const { lang, data, ui } = useLanguage();
  const { quoteForm } = data;
  const scopeOptions = quoteForm.scopeOptions;

  const [mode, setMode] = useState<'sourcing' | 'project'>(initialMode);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>(quoteForm.defaultScopes);
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [attachedFileName, setAttachedFileName] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const lastSubmitAtRef = useRef<number>(0);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setSelectedScopes(quoteForm.defaultScopes);
  }, [quoteForm.defaultScopes]);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((item) => item !== scope) : [...prev, scope]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // Silent honeypot trap for automated spam bots
    if (honeypot.trim()) {
      setSubmitted(true);
      return;
    }

    // Client-side rate-limit cooldown
    if (Date.now() - lastSubmitAtRef.current < SUBMIT_COOLDOWN_MS) {
      setError(
        lang === 'es'
          ? 'Ya recibimos tu solicitud reciente. Espera unos segundos antes de enviar otra.'
          : 'We just received your request. Please wait a few seconds before submitting again.'
      );
      return;
    }

    if (!name.trim() || !company.trim()) {
      setError(ui.errNameCompany);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(ui.errEmail);
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError(ui.errPhone);
      return;
    }

    if (selectedScopes.length === 0) {
      setError(ui.errScope);
      return;
    }

    setIsSending(true);
    const endpoint = (import.meta.env.VITE_INTAKE_ENDPOINT as string | undefined)?.trim();

    try {
      if (endpoint) {
        const body = new FormData();
        body.append('mode', mode);
        body.append('name', name.trim());
        body.append('company', company.trim());
        body.append('email', email.trim());
        body.append('phone', phone.trim());
        body.append('scopes', selectedScopes.join(', '));
        if (selectedProjectTitle) body.append('projectTitle', selectedProjectTitle);
        if (attachedFile) body.append('planFile', attachedFile);

        const res = await fetch(endpoint, {
          method: 'POST',
          body,
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) {
          throw new Error(`Intake submission failed (${res.status})`);
        }
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 350));
      }

      lastSubmitAtRef.current = Date.now();
      trackFormSubmission(mode, selectedScopes.length, Boolean(attachedFile));
      setSubmitted(true);
    } catch {
      setError(
        lang === 'es'
          ? 'No pudimos enviar el formulario en este momento. Intenta de nuevo o llámanos al (916) 249-7668.'
          : 'We could not send your request right now. Please try again or call our desk at (916) 249-7668.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-card text-foreground border border-border rounded-lg p-6 sm:p-8 shadow-sheet flex flex-col gap-6"
    >
      {/* Hidden Honeypot Anti-Spam Field */}
      <div className="sr-only" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website_url"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>
      <div className="border-b border-border pb-4 flex items-center justify-between gap-2">
        <span className="text-base font-bold text-foreground">{quoteForm.sheetLabel}</span>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent text-primary">
          {quoteForm.divisionTag}
        </span>
      </div>

      {selectedProjectTitle && (
        <div className="p-3.5 rounded-md border border-primary/30 bg-accent/50 flex flex-col gap-0.5">
          <span className="text-xs font-semibold text-primary">{ui.selectedProjectRef}</span>
          <span className="text-sm font-semibold text-foreground">{selectedProjectTitle}</span>
        </div>
      )}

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
              {quoteForm.modes.sourcing.title}
            </span>
            <span className="text-sm text-muted-foreground">
              {quoteForm.modes.sourcing.description}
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
              {quoteForm.modes.project.title}
            </span>
            <span className="text-sm text-muted-foreground">
              {quoteForm.modes.project.description}
            </span>
          </div>
        </button>
      </div>

      {/* 2-Column Contact Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-foreground">{ui.fullName}</span>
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
          <span className="text-sm font-semibold text-foreground">{ui.company}</span>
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
          <span className="text-sm font-semibold text-foreground">{ui.workEmail}</span>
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
          <span className="text-sm font-semibold text-foreground">{ui.phone}</span>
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

      {/* Finish Scope Toggles */}
      <div>
        <span className="text-sm font-semibold text-foreground block mb-2.5">
          {quoteForm.scopeLabel}
        </span>
        <div className="flex flex-wrap gap-2">
          {scopeOptions.map((scope) => {
            const active = selectedScopes.includes(scope);
            return (
              <button
                key={scope}
                type="button"
                aria-pressed={active}
                onClick={() => toggleScope(scope)}
                className={`px-3.5 py-1.5 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-primary bg-accent text-accent-foreground font-semibold'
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
          <span className="text-sm font-medium text-foreground truncate">
            {ui.attachedPrefix} {attachedFileName}
          </span>
          <button
            type="button"
            onClick={() => {
              setAttachedFile(null);
              setAttachedFileName('');
            }}
            aria-label="Remove attached file"
            className="inline-flex items-center justify-center size-7 rounded-sm text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer shrink-0"
          >
            <CloseIcon className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center gap-1.5 p-6 rounded-lg border border-dashed border-border bg-background hover:border-primary cursor-pointer transition-colors text-center">
          <UploadCloudIcon className="size-6 text-primary" aria-hidden="true" />
          <span className="text-[15px] font-semibold text-foreground">
            {quoteForm.uploadPrompt}
          </span>
          <span className="text-xs font-medium text-muted-foreground">{quoteForm.uploadHint}</span>
          <input
            type="file"
            accept=".pdf,.zip"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) {
                setAttachedFile(null);
                setAttachedFileName('');
                return;
              }
              const lower = file.name.toLowerCase();
              const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
              if (!validExt) {
                setError(
                  lang === 'es'
                    ? 'Solo se permiten archivos PDF o ZIP.'
                    : 'Only PDF or ZIP plan files are supported.'
                );
                e.target.value = '';
                return;
              }
              if (file.size > MAX_UPLOAD_BYTES) {
                setError(
                  lang === 'es'
                    ? 'El archivo excede el límite de 250 MB.'
                    : 'File exceeds the 250 MB upload limit.'
                );
                e.target.value = '';
                return;
              }
              setError('');
              setAttachedFile(file);
              setAttachedFileName(file.name);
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
            <LoaderIcon className="size-4 animate-spin" aria-hidden="true" />
            <span>{quoteForm.sendingLabel}</span>
          </>
        ) : (
          <>
            <span>{quoteForm.submitLabel}</span>
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </>
        )}
      </button>

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 rounded-lg border border-primary bg-accent text-accent-foreground text-sm flex items-center gap-2.5"
        >
          <CheckCircleIcon className="size-4 text-primary shrink-0" aria-hidden="true" />
          <span>{quoteForm.successMessage}</span>
        </div>
      )}
    </form>
  );
}
