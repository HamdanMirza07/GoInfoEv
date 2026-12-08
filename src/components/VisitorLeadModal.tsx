import React, { useState, useEffect, useRef } from 'react';
import { X, MessageCircle, User, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export const VISITOR_LEAD_STORAGE_KEY = 'goinfoev_visitor_lead';
export const VISITOR_LEAD_DISMISSED_SESSION_KEY = 'goinfoev_visitor_lead_dismissed';

interface VisitorLeadModalProps {
  isOpen: boolean;
  onClose: (reason?: 'dismissed' | 'submitted') => void;
}

export const VisitorLeadModal: React.FC<VisitorLeadModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedLead, setSubmittedLead] = useState<{ name: string; phone: string; id?: string } | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 80);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose(submittedLead ? 'submitted' : 'dismissed');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, submittedLead]);

  if (!isOpen) return null;

  const validateInputs = (): string | null => {
    const cleanName = name.trim();
    const cleanWhatsapp = whatsapp.trim();
    const digits = cleanWhatsapp.replace(/\D/g, '');

    if (cleanName.length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (digits.length < 10 || digits.length > 15) {
      return 'Please enter a valid WhatsApp number (e.g. 0300-1234567 or +923001234567).';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErr = validateInputs();
    if (validationErr) {
      setError(validationErr);
      return;
    }

    setSubmitting(true);
    setError('');

    const cleanName = name.trim();
    const cleanWhatsapp = whatsapp.trim();
    const pageUrl = typeof window !== 'undefined' ? window.location.pathname || '/' : '/';

    try {
      const res = await fetch('/api/leads/visitor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          whatsapp: cleanWhatsapp,
          pageUrl,
        }),
      });

      const isJson = res.headers.get('content-type')?.includes('application/json');
      const data = isJson ? await res.json().catch(() => ({})) : {};

      if (!res.ok) {
        setError(data?.error || 'Could not submit your details. Please try again.');
        setSubmitting(false);
        return;
      }

      const savedRecord = {
        id: data?.leadId || data?.inquiry?.id,
        name: data?.inquiry?.name || cleanName,
        phone: data?.inquiry?.phone || cleanWhatsapp,
        submittedAt: new Date().toISOString(),
      };

      try {
        localStorage.setItem(VISITOR_LEAD_STORAGE_KEY, JSON.stringify(savedRecord));
        sessionStorage.removeItem(VISITOR_LEAD_DISMISSED_SESSION_KEY);
      } catch {
        // Ignore storage errors in restricted browser modes
      }

      setSubmittedLead({
        id: savedRecord.id,
        name: savedRecord.name,
        phone: savedRecord.phone,
      });
      setSubmitting(false);

      window.setTimeout(() => {
        onClose('submitted');
      }, 1800);
    } catch {
      setError('Network error while saving your details. Please check your connection and try again.');
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B2B]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="visitor-lead-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose(submittedLead ? 'submitted' : 'dismissed');
        }
      }}
    >
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#071B2B] text-white px-6 py-5 relative">
          <button
            type="button"
            onClick={() => onClose(submittedLead ? 'submitted' : 'dismissed')}
            aria-label="Close form"
            className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 pr-8">
            <div className="w-10 h-10 rounded-xl bg-[#16A36A] flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#F0B429]">
                goinfoEV Pakistan
              </p>
              <h2
                id="visitor-lead-modal-title"
                className="text-lg font-extrabold tracking-tight text-white leading-snug"
              >
                Get EV Price Alerts on WhatsApp
              </h2>
            </div>
          </div>

          <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
            Share your name and WhatsApp number to receive verified EV prices, subsidy updates, and dealer availability in Pakistan.
          </p>
        </div>

        {/* Body */}
        <div className="p-6">
          {submittedLead ? (
            <div className="py-4 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-[#16A36A]">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-[#071B2B]">
                  Thank you, {submittedLead.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Your WhatsApp number (<span className="font-mono font-semibold text-[#071B2B]">{submittedLead.phone}</span>) is registered. Our team will share relevant EV updates shortly.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onClose('submitted')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#16A36A] hover:bg-[#138e5b] text-white text-sm font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Continue Exploring EVs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="visitor-lead-name"
                  className="block text-xs font-bold text-[#071B2B] mb-1.5"
                >
                  Full Name <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={nameInputRef}
                    id="visitor-lead-name"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={100}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g. Ali Raza"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#F5F8F6]/60 text-sm text-[#071B2B] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16A36A] focus:border-[#16A36A] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="visitor-lead-whatsapp"
                  className="block text-xs font-bold text-[#071B2B] mb-1.5"
                >
                  WhatsApp Number <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <MessageCircle className="w-4 h-4 text-[#16A36A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="visitor-lead-whatsapp"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    maxLength={24}
                    value={whatsapp}
                    onChange={(e) => {
                      setWhatsapp(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g. 0300-1234567"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#F5F8F6]/60 text-sm font-mono text-[#071B2B] placeholder:text-slate-400 placeholder:font-sans focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16A36A] focus:border-[#16A36A] transition-colors"
                  />
                </div>
                <p className="text-[11px] text-slate-500 mt-1.5">
                  Pakistani (03XX-XXXXXXX) or international (+92...) WhatsApp format supported.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-4 rounded-xl bg-[#16A36A] hover:bg-[#138e5b] disabled:opacity-60 text-white text-sm font-extrabold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-xs"
              >
                {submitting ? (
                  <span>Saving details...</span>
                ) : (
                  <>
                    <span>Submit &amp; Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span>No spam — EV updates only</span>
                </span>
                <button
                  type="button"
                  onClick={() => onClose('dismissed')}
                  className="text-slate-600 hover:text-[#071B2B] font-semibold underline underline-offset-2 cursor-pointer"
                >
                  Skip for now
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
