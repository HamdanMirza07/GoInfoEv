import React, { useState } from 'react';
import {
  FileDown,
  Share2,
  Check,
  Copy,
  X,
  MessageCircle,
  Loader2,
  FileText,
} from 'lucide-react';
import type jsPDF from 'jspdf';
import { shareOrDownloadPdf } from '../utils/pdfReports';

interface ReportExportActionsProps {
  reportTitle: string;
  buildPdf: () => { doc: jsPDF; filename: string };
  getShareText: () => string;
  variant?: 'emerald' | 'amber';
}

export const ReportExportActions: React.FC<ReportExportActionsProps> = ({
  reportTitle,
  buildPdf,
  getShareText,
  variant = 'emerald',
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const primaryBtnClass =
    variant === 'amber'
      ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm'
      : 'bg-[#16A36A] hover:bg-[#138e5b] text-white shadow-sm';

  const handleDownloadPdf = () => {
    setIsExporting(true);
    try {
      const { doc, filename } = buildPdf();
      doc.save(filename);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 2500);
    } catch (err) {
      console.error('Failed to generate PDF report:', err);
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  const handleShareClick = async () => {
    const canShareFiles =
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function';

    if (canShareFiles) {
      try {
        const { doc, filename } = buildPdf();
        const testFile = new File([doc.output('blob')], filename, { type: 'application/pdf' });
        if (navigator.canShare({ files: [testFile] })) {
          await shareOrDownloadPdf(doc, filename, reportTitle, getShareText());
          return;
        }
      } catch (err) {
        console.warn('Native PDF file share fallback to modal:', err);
      }
    }
    setShowShareModal(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(getShareText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.warn('Clipboard copy failed:', err);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(getShareText())}`;

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={handleDownloadPdf}
          disabled={isExporting}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer disabled:opacity-60 ${primaryBtnClass}`}
          title={`Download ${reportTitle} as formatted PDF`}
        >
          {isExporting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : exportSuccess ? (
            <Check className="w-4 h-4" />
          ) : (
            <FileDown className="w-4 h-4" />
          )}
          <span>{exportSuccess ? 'PDF Saved!' : 'Export PDF Report'}</span>
        </button>

        <button
          type="button"
          onClick={handleShareClick}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#071B2B] border border-slate-300 text-xs font-extrabold transition-all cursor-pointer shadow-2xs"
          title={`Save or share ${reportTitle}`}
        >
          <Share2 className="w-4 h-4 text-[#16A36A]" />
          <span>Share</span>
        </button>
      </div>

      {showShareModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowShareModal(false)}
        >
          <div
            className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 text-[#071B2B]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-[#F5F8F6] border border-slate-200 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#16A36A]" />
                </div>
                <div>
                  <h3 className="text-base font-black text-[#071B2B]">Save or Share Report</h3>
                  <p className="text-xs text-slate-500">{reportTitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Close share dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#F5F8F6] border border-slate-200/90 rounded-2xl p-3.5 text-[11px] font-mono text-slate-700 whitespace-pre-wrap leading-relaxed max-h-44 overflow-y-auto">
              {getShareText()}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  handleDownloadPdf();
                  setShowShareModal(false);
                }}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${primaryBtnClass}`}
              >
                <FileDown className="w-4 h-4" />
                <span>Download PDF</span>
              </button>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#071B2B] text-xs font-extrabold transition-all cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#16A36A]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Summary Copied!' : 'Copy Summary'}</span>
              </button>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#16A36A]" />
              <span>Share Summary via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
