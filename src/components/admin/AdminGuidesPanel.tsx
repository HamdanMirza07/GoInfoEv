import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  Upload,
  Plus,
  Trash2,
  Edit3,
  Search,
  CheckCircle2,
  AlertCircle,
  Download,
  RotateCcw,
  Save,
  X,
} from 'lucide-react';
import type { GuideArticle } from '../../data/batteryGuidesData';
import { getAdminAuthHeaders } from '../../utils/authHeaders';
import {
  SAMPLE_GUIDES_CSV,
  StoredGuidesState,
  downloadTextFile,
  fetchGuidesStateFromServer,
  mergeGuidesList,
  notifyContentUpdated,
  parseBulkGuidesInput,
  saveLocalGuidesState,
  slugifyContentId,
} from '../../utils/contentStore';

interface AdminGuidesPanelProps {
  onTotalCountChange?: (count: number) => void;
  onAuthExpired?: () => void;
}

interface GuideSectionDraft {
  heading: string;
  content: string;
  bulletsText: string;
}

interface SpecRowDraft {
  label: string;
  value: string;
}

export const AdminGuidesPanel: React.FC<AdminGuidesPanelProps> = ({
  onTotalCountChange,
  onAuthExpired,
}) => {
  const [subMode, setSubMode] = useState<'compose' | 'bulk' | 'library'>('compose');
  const [guidesState, setGuidesState] = useState<StoredGuidesState>({ customGuides: [], deletedIds: [] });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  // Composer fields
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [slugId, setSlugId] = useState('');
  const [category, setCategory] = useState<'battery' | 'maintenance'>('battery');
  const [readTime, setReadTime] = useState('5 min read');
  const [summary, setSummary] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [quickTip, setQuickTip] = useState('');
  const [sections, setSections] = useState<GuideSectionDraft[]>([
    { heading: '', content: '', bulletsText: '' },
  ]);
  const [specsTable, setSpecsTable] = useState<SpecRowDraft[]>([]);

  // Bulk upload fields
  const [bulkRawText, setBulkRawText] = useState('');
  const [bulkFilename, setBulkFilename] = useState('');
  const [bulkPreview, setBulkPreview] = useState<GuideArticle[]>([]);
  const [bulkParseError, setBulkParseError] = useState('');

  // Library search & filter
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState<'all' | 'battery' | 'maintenance'>('all');

  const mergedGuides = useMemo(() => mergeGuidesList('all', guidesState), [guidesState]);
  const customIdSet = useMemo(
    () => new Set(guidesState.customGuides.map((g) => g.id)),
    [guidesState.customGuides]
  );

  const loadGuides = async () => {
    setLoading(true);
    const state = await fetchGuidesStateFromServer();
    setGuidesState(state);
    onTotalCountChange?.(mergeGuidesList('all', state).length);
    setLoading(false);
  };

  useEffect(() => {
    loadGuides();
  }, []);

  const resetComposer = () => {
    setEditingId(null);
    setTitle('');
    setSlugId('');
    setCategory('battery');
    setReadTime('5 min read');
    setSummary('');
    setHighlightsText('');
    setQuickTip('');
    setSections([{ heading: '', content: '', bulletsText: '' }]);
    setSpecsTable([]);
  };

  const loadGuideIntoComposer = (guide: GuideArticle) => {
    setEditingId(guide.id);
    setTitle(guide.title);
    setSlugId(guide.id);
    setCategory(guide.category);
    setReadTime(guide.readTime);
    setSummary(guide.summary);
    setHighlightsText((guide.highlights || []).join('\n'));
    setQuickTip(guide.quickTip || '');
    setSections(
      guide.sections.length > 0
        ? guide.sections.map((s) => ({
            heading: s.heading,
            content: s.content || '',
            bulletsText: (s.bullets || []).join('\n'),
          }))
        : [{ heading: '', content: '', bulletsText: '' }]
    );
    setSpecsTable(guide.specsTable ? [...guide.specsTable] : []);
    setSubMode('compose');
  };

  const handlePublishGuide = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    if (!title.trim() || !summary.trim()) {
      setError('Guide title and summary are required.');
      return;
    }

    const finalId = slugifyContentId(slugId || title, 'guide');
    const cleanSections = sections
      .filter((s) => s.heading.trim() || s.content.trim() || s.bulletsText.trim())
      .map((s) => {
        const bullets = s.bulletsText
          .split('\n')
          .map((b) => b.trim())
          .filter(Boolean);
        return {
          heading: s.heading.trim() || 'Guide Details',
          ...(s.content.trim() ? { content: s.content.trim() } : {}),
          ...(bullets.length > 0 ? { bullets } : {}),
        };
      });

    const cleanSpecs = specsTable
      .map((r) => ({ label: r.label.trim(), value: r.value.trim() }))
      .filter((r) => r.label && r.value);

    const highlights = highlightsText
      .split('\n')
      .map((h) => h.trim())
      .filter(Boolean);

    const payload: GuideArticle = {
      id: finalId,
      title: title.trim(),
      category,
      readTime: readTime.trim() || '5 min read',
      summary: summary.trim(),
      highlights: highlights.length > 0 ? highlights : [summary.trim()],
      sections:
        cleanSections.length > 0
          ? cleanSections
          : [{ heading: 'Overview', content: summary.trim() }],
      ...(quickTip.trim() ? { quickTip: quickTip.trim() } : {}),
      ...(cleanSpecs.length > 0 ? { specsTable: cleanSpecs } : {}),
    };

    setSaving(true);
    try {
      const res = await fetch('/api/admin/guides', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        onAuthExpired?.();
        return;
      }
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.ok && isJson) {
        const data = await res.json();
        const nextState: StoredGuidesState = {
          customGuides: data.customGuides || [],
          deletedIds: data.deletedIds || [],
        };
        setGuidesState(nextState);
        saveLocalGuidesState(nextState);
        notifyContentUpdated();
        onTotalCountChange?.(mergeGuidesList('all', nextState).length);
        setNotice(`Published guide "${payload.title}" live to EV Guides.`);
        resetComposer();
      } else if (!isJson || res.status === 404 || res.status >= 500) {
        const nextState: StoredGuidesState = {
          customGuides: [payload, ...guidesState.customGuides.filter((g) => g.id !== payload.id)],
          deletedIds: guidesState.deletedIds.filter((id) => id !== payload.id),
        };
        setGuidesState(nextState);
        saveLocalGuidesState(nextState);
        notifyContentUpdated();
        onTotalCountChange?.(mergeGuidesList('all', nextState).length);
        setNotice(`Saved guide "${payload.title}" locally.`);
        resetComposer();
      } else {
        const err = isJson ? await res.json().catch(() => ({})) : {};
        setError(err.error || 'Failed to publish EV guide.');
      }
    } catch {
      const nextState: StoredGuidesState = {
        customGuides: [payload, ...guidesState.customGuides.filter((g) => g.id !== payload.id)],
        deletedIds: guidesState.deletedIds.filter((id) => id !== payload.id),
      };
      setGuidesState(nextState);
      saveLocalGuidesState(nextState);
      notifyContentUpdated();
      onTotalCountChange?.(mergeGuidesList('all', nextState).length);
      setNotice(`Saved guide "${payload.title}" locally.`);
      resetComposer();
    } finally {
      setSaving(false);
    }
  };

  const handleBulkFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setBulkFilename(file.name);
    setBulkRawText(text);
    const parsed = parseBulkGuidesInput(text, file.name);
    setBulkPreview(parsed.items);
    setBulkParseError(parsed.error || '');
  };

  const handleParseBulkText = (text: string) => {
    setBulkRawText(text);
    if (!text.trim()) {
      setBulkPreview([]);
      setBulkParseError('');
      return;
    }
    const parsed = parseBulkGuidesInput(text, bulkFilename);
    setBulkPreview(parsed.items);
    setBulkParseError(parsed.error || '');
  };

  const handleBulkUploadSubmit = async () => {
    if (bulkPreview.length === 0) return;
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const res = await fetch('/api/admin/guides/bulk', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ guides: bulkPreview }),
      });
      if (res.status === 401) {
        onAuthExpired?.();
        return;
      }
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.ok && isJson) {
        const data = await res.json();
        const nextState: StoredGuidesState = {
          customGuides: data.customGuides || [],
          deletedIds: data.deletedIds || [],
        };
        setGuidesState(nextState);
        saveLocalGuidesState(nextState);
        notifyContentUpdated();
        onTotalCountChange?.(mergeGuidesList('all', nextState).length);
        setNotice(`Uploaded ${data.importedCount || bulkPreview.length} EV guides live.`);
        setBulkRawText('');
        setBulkFilename('');
        setBulkPreview([]);
        setSubMode('library');
      } else if (!isJson || res.status === 404 || res.status >= 500) {
        const incomingIds = new Set(bulkPreview.map((g) => g.id));
        const nextState: StoredGuidesState = {
          customGuides: [...bulkPreview, ...guidesState.customGuides.filter((g) => !incomingIds.has(g.id))],
          deletedIds: guidesState.deletedIds.filter((id) => !incomingIds.has(id)),
        };
        setGuidesState(nextState);
        saveLocalGuidesState(nextState);
        notifyContentUpdated();
        onTotalCountChange?.(mergeGuidesList('all', nextState).length);
        setNotice(`Saved ${bulkPreview.length} guides locally.`);
        setBulkPreview([]);
        setBulkRawText('');
      } else {
        const err = isJson ? await res.json().catch(() => ({})) : {};
        setError(err.error || 'Bulk guide upload failed.');
      }
    } catch {
      const incomingIds = new Set(bulkPreview.map((g) => g.id));
      const nextState: StoredGuidesState = {
        customGuides: [...bulkPreview, ...guidesState.customGuides.filter((g) => !incomingIds.has(g.id))],
        deletedIds: guidesState.deletedIds.filter((id) => !incomingIds.has(id)),
      };
      setGuidesState(nextState);
      saveLocalGuidesState(nextState);
      notifyContentUpdated();
      onTotalCountChange?.(mergeGuidesList('all', nextState).length);
      setNotice(`Saved ${bulkPreview.length} guides locally.`);
      setBulkPreview([]);
      setBulkRawText('');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteGuide = async (id: string) => {
    setError('');
    setNotice('');
    try {
      const res = await fetch(`/api/admin/guides/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      if (res.status === 401) {
        onAuthExpired?.();
        return;
      }
      if (res.ok) {
        const data = await res.json();
        const nextState: StoredGuidesState = {
          customGuides: data.customGuides || [],
          deletedIds: data.deletedIds || [],
        };
        setGuidesState(nextState);
        saveLocalGuidesState(nextState);
        notifyContentUpdated();
        onTotalCountChange?.(mergeGuidesList('all', nextState).length);
        setNotice('Guide removed from live EV Guides.');
      }
    } catch {
      const nextState: StoredGuidesState = {
        customGuides: guidesState.customGuides.filter((g) => g.id !== id),
        deletedIds: Array.from(new Set([...guidesState.deletedIds, id])),
      };
      setGuidesState(nextState);
      saveLocalGuidesState(nextState);
      notifyContentUpdated();
      onTotalCountChange?.(mergeGuidesList('all', nextState).length);
    }
  };

  const handleRestoreDeleted = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/guides/${encodeURIComponent(id)}/restore`, {
        method: 'POST',
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      if (res.status === 401) {
        onAuthExpired?.();
        return;
      }
      if (res.ok) {
        const data = await res.json();
        const nextState: StoredGuidesState = {
          customGuides: data.customGuides || [],
          deletedIds: data.deletedIds || [],
        };
        setGuidesState(nextState);
        saveLocalGuidesState(nextState);
        notifyContentUpdated();
        onTotalCountChange?.(mergeGuidesList('all', nextState).length);
      }
    } catch {
      // ignore
    }
  };

  const filteredLibrary = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mergedGuides.filter((g) => {
      const matchCat = filterCat === 'all' || g.category === filterCat;
      const matchQ =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.id.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [mergedGuides, search, filterCat]);

  return (
    <div className="space-y-5">
      {/* Sub-mode switcher */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubMode('compose')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              subMode === 'compose' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{editingId ? 'Editing Guide' : 'Create EV Guide'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubMode('bulk')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              subMode === 'bulk' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Bulk CSV / JSON Upload</span>
          </button>

          <button
            type="button"
            onClick={() => setSubMode('library')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              subMode === 'library' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="tabular-nums">Published Guides ({mergedGuides.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500 font-medium tabular-nums">
          <span>Custom: <strong className="text-slate-900">{guidesState.customGuides.length}</strong></span>
          <span className="text-slate-300">·</span>
          <span>Live Total: <strong className="text-slate-900">{mergedGuides.length}</strong></span>
        </div>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* MODE 1: SINGLE GUIDE COMPOSER */}
      {subMode === 'compose' && (
        <form onSubmit={handlePublishGuide} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                {editingId ? `Edit Guide: ${editingId}` : 'Publish New EV Technical / Owner Guide'}
              </h3>
              <p className="text-xs text-slate-500">
                New guides appear immediately in the Battery Guides or Maintenance Guides tabs on the EV Guides page.
              </p>
            </div>
            {editingId && (
              <button
                type="button"
                onClick={resetComposer}
                className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancel Edit</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Guide Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!editingId) setSlugId(slugifyContentId(e.target.value, 'guide'));
                }}
                placeholder="e.g. LFP vs Graphene Heat Tolerance in Multan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">URL Slug ID *</label>
              <input
                type="text"
                required
                value={slugId}
                onChange={(e) => setSlugId(e.target.value)}
                placeholder="lfp-vs-graphene-multan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Guide Section Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as 'battery' | 'maintenance')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white"
              >
                <option value="battery">Battery Master Guides</option>
                <option value="maintenance">Maintenance &amp; Troubleshooting Guides</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Estimated Read Time</label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="6 min read"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Guide Summary *</label>
              <textarea
                rows={3}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Concise overview of what this technical guide explains..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Key Takeaways (one per line)</label>
              <textarea
                rows={3}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                placeholder={"Check charger cutoff at 84V\nKeep terminals clean every 3 months"}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>
          </div>

          {/* Dynamic Guide Sections */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                Guide Sections &amp; Checklists ({sections.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  setSections((prev) => [...prev, { heading: '', content: '', bulletsText: '' }])
                }
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Section</span>
              </button>
            </div>

            {sections.map((sec, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-600">Section #{idx + 1}</span>
                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setSections((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-rose-600 hover:underline font-bold cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={sec.heading}
                  onChange={(e) =>
                    setSections((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, heading: e.target.value } : item))
                    )
                  }
                  placeholder="Section heading..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
                />
                <textarea
                  rows={2}
                  value={sec.content}
                  onChange={(e) =>
                    setSections((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, content: e.target.value } : item))
                    )
                  }
                  placeholder="Section explanation text..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                />
                <textarea
                  rows={2}
                  value={sec.bulletsText}
                  onChange={(e) =>
                    setSections((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, bulletsText: e.target.value } : item))
                    )
                  }
                  placeholder="Optional bullet points (one bullet per line)..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                />
              </div>
            ))}
          </div>

          {/* Optional Technical Specs Table */}
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-slate-800 uppercase tracking-wider">
                Technical Specs Table (Optional)
              </span>
              <button
                type="button"
                onClick={() => setSpecsTable((prev) => [...prev, { label: '', value: '' }])}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Spec Row</span>
              </button>
            </div>
            {specsTable.map((row, rIdx) => (
              <div key={rIdx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={row.label}
                  onChange={(e) =>
                    setSpecsTable((prev) =>
                      prev.map((r, i) => (i === rIdx ? { ...r, label: e.target.value } : r))
                    )
                  }
                  placeholder="Parameter (e.g. Cycle Life)"
                  className="col-span-5 px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={row.value}
                  onChange={(e) =>
                    setSpecsTable((prev) =>
                      prev.map((r, i) => (i === rIdx ? { ...r, value: e.target.value } : r))
                    )
                  }
                  placeholder="Value (e.g. 2,500+ cycles)"
                  className="col-span-6 px-3 py-2 rounded-xl border border-slate-300"
                />
                <button
                  type="button"
                  onClick={() => setSpecsTable((prev) => prev.filter((_, i) => i !== rIdx))}
                  className="col-span-1 p-2 text-rose-600 hover:bg-rose-50 rounded-xl cursor-pointer flex justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="text-xs">
            <label className="block font-bold text-slate-700 mb-1">Expert Pro-Tip Callout (Optional)</label>
            <input
              type="text"
              value={quickTip}
              onChange={(e) => setQuickTip(e.target.value)}
              placeholder="e.g. Let hot battery cool 30 minutes after riding before connecting charger."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={resetComposer}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 cursor-pointer"
            >
              Clear Form
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Publishing...' : editingId ? 'Update Guide' : 'Publish Guide Live'}</span>
            </button>
          </div>
        </form>
      )}

      {/* MODE 2: BULK CSV / JSON UPLOAD */}
      {subMode === 'bulk' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Bulk Upload EV Guides (CSV or JSON)</h3>
              <p className="text-xs text-slate-500">
                Upload multiple battery or maintenance guides at once via .csv or .json file.
              </p>
            </div>
            <button
              type="button"
              onClick={() => downloadTextFile('goinfoev-guides-sample.csv', SAMPLE_GUIDES_CSV, 'text/csv;charset=utf-8')}
              className="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" />
              <span>Download Sample CSV</span>
            </button>
          </div>

          <label className="block border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-2xl p-6 text-center bg-slate-50/70 cursor-pointer transition-colors">
            <Upload className="w-7 h-7 text-blue-600 mx-auto mb-2" />
            <div className="text-xs font-extrabold text-slate-800">
              {bulkFilename ? `Selected: ${bulkFilename}` : 'Choose a .CSV or .JSON Guides File'}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Columns: id, title, category (battery|maintenance), readTime, summary, highlights, sectionHeading, sectionContent, bullets, quickTip
            </div>
            <input
              type="file"
              accept=".csv,.json,text/csv,application/json"
              onChange={handleBulkFileChange}
              className="hidden"
            />
          </label>

          <div className="text-xs">
            <label className="block font-bold text-slate-700 mb-1">Or Paste CSV / JSON Directly</label>
            <textarea
              rows={6}
              value={bulkRawText}
              onChange={(e) => handleParseBulkText(e.target.value)}
              placeholder='Paste JSON array of GuideArticle objects or CSV rows here...'
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-[11px]"
            />
          </div>

          {bulkParseError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {bulkParseError}
            </div>
          )}

          {bulkPreview.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-emerald-700">
                  Ready to publish {bulkPreview.length} guide{bulkPreview.length > 1 ? 's' : ''}
                </span>
                <button
                  type="button"
                  onClick={handleBulkUploadSubmit}
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{saving ? 'Uploading...' : `Publish ${bulkPreview.length} Guides Live`}</span>
                </button>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200 max-h-60 overflow-y-auto">
                {bulkPreview.map((g) => (
                  <div key={g.id} className="p-3 text-xs flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 truncate">{g.title}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{g.id} · {g.category}</div>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-600 shrink-0">{g.readTime}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 3: PUBLISHED GUIDES LIBRARY */}
      {subMode === 'library' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search EV guides by title or slug..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value as any)}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700"
            >
              <option value="all">All Guide Categories</option>
              <option value="battery">Battery Guides</option>
              <option value="maintenance">Maintenance Guides</option>
            </select>
          </div>

          {guidesState.deletedIds.length > 0 && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-amber-900">
                Hidden built-in guides ({guidesState.deletedIds.length}):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {guidesState.deletedIds.map((delId) => (
                  <button
                    key={delId}
                    type="button"
                    onClick={() => handleRestoreDeleted(delId)}
                    className="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 font-mono text-[11px] hover:bg-amber-100 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Restore {delId}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-200">
            {loading ? (
              <div className="p-8 text-center text-xs text-slate-500">Loading EV guides...</div>
            ) : filteredLibrary.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">No EV guides match your filter.</div>
            ) : (
              filteredLibrary.map((guide) => {
                const isCustom = customIdSet.has(guide.id);
                return (
                  <div key={guide.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-extrabold text-slate-900">{guide.title}</span>
                        <span className={`inline-flex items-center gap-1 text-[11px] font-bold ${isCustom ? 'text-blue-700' : 'text-slate-500'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${isCustom ? 'bg-blue-600' : 'bg-slate-400'}`} />
                          <span>{isCustom ? 'Admin Uploaded' : 'Built-in'}</span>
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-2">
                        <span className="capitalize">{guide.category} Guide</span>
                        <span>·</span>
                        <span className="font-mono">{guide.id}</span>
                        <span>·</span>
                        <span>{guide.readTime}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => loadGuideIntoComposer(guide)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-blue-600" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteGuide(guide.id)}
                        className="px-3 py-1.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-xs font-bold text-rose-700 flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{isCustom ? 'Delete' : 'Hide'}</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
