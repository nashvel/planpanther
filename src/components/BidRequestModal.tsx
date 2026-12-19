import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Phone, Upload, X } from 'lucide-react';
import { useBodyScrollLock } from '../hooks/use-body-scroll-lock';

interface BidRequestModalProps {
  isOpen: boolean;
  initialMode: 'project' | 'sourcing';
  onClose: () => void;
}

const SCOPE_OPTIONS = [
  'Carpet Tile',
  'Commercial LVT',
  'Sheet Vinyl',
  'Epoxy Terrazzo',
  'Porcelain Tile',
  'Hardwood',
  'Rubber Flooring',
  'Base & Transitions',
];

export function BidRequestModal({
  isOpen,
  initialMode,
  onClose,
}: BidRequestModalProps) {
  const [mode, setMode] = useState<'project' | 'sourcing'>(initialMode);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [territory, setTerritory] = useState('Bay Area / Tri-Valley (75 mi)');
  const [bidDueDate, setBidDueDate] = useState('');
  const [planLink, setPlanLink] = useState('');
  const [attachedFileName, setAttachedFileName] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'Carpet Tile',
    'Commercial LVT',
  ]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((item) => item !== scope) : [...prev, scope]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !company.trim()) {
      setError('Please enter your name and flooring company.');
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
      setError('Please select at least one Division 09 floor finish scope.');
      return;
    }

    const refNumber = `PP-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refNumber);
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B131E]/70 flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bid-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="bg-[#FFFFFF] border border-[#E4E0D8] rounded-[8px] w-full max-w-[640px] max-h-[94vh] sm:max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Cobalt Rule */}
        <div className="h-[3px] w-full bg-[#0074C8]" aria-hidden="true" />

        {/* Header */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#E4E0D8] flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.1em] text-[#0074C8]">
              PLANPANTHER · DIVISION 09 ESTIMATING DESK
            </p>
            <h2
              id="bid-modal-title"
              className="mt-1 font-display text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[#18181B]"
            >
              {submittedRef ? 'Request Received' : 'Submit Plans or Define Your Scope'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close modal"
            className="w-10 h-10 inline-flex items-center justify-center text-[#52525B] hover:text-[#18181B] hover:bg-[#F7F5F0] rounded-[6px] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {submittedRef ? (
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-3.5">
              <CheckCircle2 className="w-6 h-6 text-[#0074C8] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-mono text-[12px] font-semibold text-[#0074C8]">
                  REFERENCE #{submittedRef}
                </p>
                <h3 className="mt-1 font-display text-[19px] font-bold text-[#18181B]">
                  Your estimating desk request is logged.
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#52525B]">
                  Thank you, <strong className="text-[#18181B]">{name}</strong>. An estimator
                  will review your {mode === 'project' ? 'project plans' : 'territory criteria'}{' '}
                  for <strong className="text-[#18181B]">{company}</strong> and follow up at{' '}
                  <span className="font-mono text-[13px] text-[#18181B]">{email}</span> within
                  2 business hours.
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-surface-subtle border border-border rounded-[6px] text-[13px] flex flex-col gap-1.5">
              <p>
                <span className="font-mono text-[11px] text-[#52525B]">SERVICE TYPE: </span>
                <span className="font-medium text-[#18181B]">
                  {mode === 'project'
                    ? 'Single Project / Overflow Takeoff'
                    : 'Ongoing Commercial Project Sourcing'}
                </span>
              </p>
              <p>
                <span className="font-mono text-[11px] text-[#52525B]">SCOPES: </span>
                <span className="font-medium text-[#18181B]">{selectedScopes.join(', ')}</span>
              </p>
              <p>
                <span className="font-mono text-[11px] text-[#52525B]">TERRITORY: </span>
                <span className="font-medium text-[#18181B]">{territory}</span>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <a
                href="tel:+19162497668"
                className="inline-flex items-center gap-1.5 font-mono text-[13px] text-[#52525B] hover:text-[#0074C8]"
              >
                <Phone className="w-3.5 h-3.5 text-[#0074C8]" aria-hidden="true" />
                Urgent deadline? Call (916) 249-7668
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-2.5 bg-[#0074C8] hover:bg-[#005FA3] text-white text-[14px] font-semibold rounded-[6px] cursor-pointer"
              >
                Return to page
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-4 sm:p-6 flex flex-col gap-5">
            {/* Mode Switcher */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 p-1 bg-[#F1EEE8] rounded-[6px]">
              <button
                type="button"
                onClick={() => setMode('project')}
                className={`min-h-[42px] py-2 px-3 rounded-[4px] text-[14px] font-medium transition-colors cursor-pointer ${
                  mode === 'project'
                    ? 'bg-[#FFFFFF] text-[#18181B] border border-[#E4E0D8]'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                Submit a Project Takeoff
              </button>
              <button
                type="button"
                onClick={() => setMode('sourcing')}
                className={`min-h-[42px] py-2 px-3 rounded-[4px] text-[14px] font-medium transition-colors cursor-pointer ${
                  mode === 'sourcing'
                    ? 'bg-[#FFFFFF] text-[#18181B] border border-[#E4E0D8]'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                Ongoing Project Sourcing
              </button>
            </div>

            {/* Contact Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bid-name" className="block text-[14px] font-medium text-[#18181B] mb-1.5">
                  Your Name *
                </label>
                <input
                  id="bid-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jordan Alvarez"
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D4CFC5] focus:border-[#0074C8] focus:outline-none rounded-[6px] text-base sm:text-[15px] text-[#18181B]"
                />
              </div>

              <div>
                <label htmlFor="bid-company" className="block text-[14px] font-medium text-[#18181B] mb-1.5">
                  Flooring Company *
                </label>
                <input
                  id="bid-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Pacific Commercial Flooring"
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D4CFC5] focus:border-[#0074C8] focus:outline-none rounded-[6px] text-base sm:text-[15px] text-[#18181B]"
                />
              </div>

              <div>
                <label htmlFor="bid-email" className="block text-[14px] font-medium text-[#18181B] mb-1.5">
                  Work Email *
                </label>
                <input
                  id="bid-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="estimating@company.com"
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D4CFC5] focus:border-[#0074C8] focus:outline-none rounded-[6px] text-base sm:text-[15px] text-[#18181B]"
                />
              </div>

              <div>
                <label htmlFor="bid-phone" className="block text-[14px] font-medium text-[#18181B] mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="bid-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(916) 555-0148"
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D4CFC5] focus:border-[#0074C8] focus:outline-none rounded-[6px] tabular-nums text-base sm:text-[15px] text-[#18181B]"
                />
              </div>
            </div>

            {/* Territory / Bid Due Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bid-territory" className="block text-[14px] font-medium text-[#18181B] mb-1.5">
                  Preferred Area / Mile Radius
                </label>
                <input
                  id="bid-territory"
                  type="text"
                  value={territory}
                  onChange={(e) => setTerritory(e.target.value)}
                  placeholder="e.g. Bay Area / 75 mi radius"
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D4CFC5] focus:border-[#0074C8] focus:outline-none rounded-[6px] text-base sm:text-[15px] text-[#18181B]"
                />
              </div>

              {mode === 'project' && (
                <div>
                  <label htmlFor="bid-due" className="block text-[14px] font-medium text-[#18181B] mb-1.5">
                    Bid Due Date
                  </label>
                  <input
                    id="bid-due"
                    type="date"
                    value={bidDueDate}
                    onChange={(e) => setBidDueDate(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D4CFC5] focus:border-[#0074C8] focus:outline-none rounded-[6px] tabular-nums text-base sm:text-[15px] text-[#18181B]"
                  />
                </div>
              )}
            </div>

            {/* Plan Link or Drawing Upload (for Project mode) */}
            {mode === 'project' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bid-link" className="block text-[14px] font-medium text-[#18181B] mb-1.5">
                    Plan Room Link (BuildingConnected, Procore, etc.)
                  </label>
                  <input
                    id="bid-link"
                    type="url"
                    value={planLink}
                    onChange={(e) => setPlanLink(e.target.value)}
                    placeholder="https://app.buildingconnected.com/..."
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D4CFC5] focus:border-[#0074C8] focus:outline-none rounded-[6px] text-base sm:text-[15px] text-[#18181B]"
                  />
                </div>
                <div>
                  <label htmlFor="bid-file" className="block text-[14px] font-medium text-[#18181B] mb-1.5">
                    Or Attach Architectural PDF Set
                  </label>
                  <label
                    htmlFor="bid-file"
                    className="min-h-[44px] flex items-center gap-2 px-3.5 py-2.5 bg-[#FAF9F6] border border-dashed border-[#CBC5B9] hover:border-[#0074C8] rounded-[6px] text-[14px] text-[#52525B] cursor-pointer truncate"
                  >
                    <Upload className="w-4 h-4 text-[#0074C8] shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {attachedFileName || 'Choose PDF / ZIP drawing set'}
                    </span>
                    <input
                      id="bid-file"
                      type="file"
                      accept=".pdf,.zip"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        setAttachedFileName(file ? file.name : '');
                      }}
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Division 09 Floor Finishes Scope Selector */}
            <div>
              <p className="text-[14px] font-medium text-[#18181B] mb-2">
                Floor Finishes in Scope *
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SCOPE_OPTIONS.map((scope) => {
                  const checked = selectedScopes.includes(scope);
                  return (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => toggleScope(scope)}
                      aria-pressed={checked}
                      className={`min-h-[42px] px-2.5 py-2 rounded-[6px] text-[13px] font-medium border text-left transition-colors cursor-pointer whitespace-nowrap truncate ${
                        checked
                          ? 'bg-[#0074C8]/[0.08] border-[#0074C8] text-[#092D45]'
                          : 'bg-[#FFFFFF] border-[#E4E0D8] text-[#52525B] hover:border-[#A1A1AA]'
                      }`}
                    >
                      {scope}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Project Notes */}
            <div>
              <label htmlFor="bid-notes" className="block text-[14px] font-medium text-[#18181B] mb-1.5">
                Additional Scope Notes (Optional)
              </label>
              <textarea
                id="bid-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Minimum SF size, specific addenda, or GC invite notes..."
                className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#D4CFC5] focus:border-[#0074C8] focus:outline-none rounded-[6px] text-base sm:text-[15px] text-[#18181B] resize-none"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[6px] border border-destructive/30 bg-destructive-surface px-3.5 py-2.5 text-[13.5px] font-medium text-destructive"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Bar */}
            <div className="pt-3 border-t border-border flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
              <a
                href="tel:+19162497668"
                className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-1.5 tabular-nums text-[14px] text-muted-foreground hover:text-primary rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                Prefer to talk? (916) 249-7668
              </a>

              <button
                type="submit"
                className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary-hover text-primary-foreground text-[15px] font-medium rounded-md transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {mode === 'project' ? 'Submit Plans' : 'Request Scope Setup'}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
