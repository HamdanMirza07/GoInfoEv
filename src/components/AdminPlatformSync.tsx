import React, { useState, useEffect } from 'react';
import {
  CloudDownload,
  KeyRound,
  RefreshCw,
  Check,
  Copy,
  AlertCircle,
  CheckCircle2,
  Save,
  Trash2,
  Globe,
  Link2,
  Building2,
  ArrowRight,
  Eye,
  EyeOff
} from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { EVModel } from '../data/evModels';
import { getAdminAuthHeaders, setAdminToken } from '../utils/authHeaders';

interface AdminPlatformSyncProps {
  availableBrands: string[];
  onStageModels?: (models: EVModel[], detectedBrand?: string) => void;
}

interface SyncStatusResponse {
  hasApiKey: boolean;
  apiKeySource: 'env' | 'generated' | 'none';
  apiKeyMasked: string;
  apiKeyCreatedAt?: string;
  sourceUrl: string;
  hasSourceToken: boolean;
  lastSyncAt?: string;
  lastSyncSummary?: string;
  apiBaseUrl?: string;
  productsSyncEndpoint?: string;
  productImageEndpointTemplate?: string;
  inboundEndpoint: string;
  inboundReadEndpoint: string;
}

export const AdminPlatformSync: React.FC<AdminPlatformSyncProps> = ({
  availableBrands,
  onStageModels,
}) => {
  const { refreshCatalog } = useCatalog();
  const [activeSubTab, setActiveSubTab] = useState<'pull' | 'apikey'>('pull');

  // External Source Pull State
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceToken, setSourceToken] = useState('');
  const [showSourceToken, setShowSourceToken] = useState(false);
  const [hasSavedToken, setHasSavedToken] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState('all');
  const [customCompany, setCustomCompany] = useState('');
  const [syncMode, setSyncMode] = useState<'replace' | 'append'>('replace');
  const [mirrorImages, setMirrorImages] = useState(true);
  const [autoPublish, setAutoPublish] = useState(true);

  const [isLoadingConfig, setIsLoadingConfig] = useState(false);
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  const [isPulling, setIsPulling] = useState(false);

  // Inbound API Key State
  const [hasApiKey, setHasApiKey] = useState(false);
  const [apiKeySource, setApiKeySource] = useState<'env' | 'generated' | 'none'>('none');
  const [apiKeyMasked, setApiKeyMasked] = useState('');
  const [newlyGeneratedKey, setNewlyGeneratedKey] = useState('');
  const [apiBaseUrl, setApiBaseUrl] = useState(() =>
    typeof window !== 'undefined' ? `${window.location.origin}/api` : '/api'
  );
  const [productsSyncEndpoint, setProductsSyncEndpoint] = useState(() =>
    typeof window !== 'undefined' ? `${window.location.origin}/api/products/sync` : '/api/products/sync'
  );
  const [productImageEndpoint, setProductImageEndpoint] = useState(() =>
    typeof window !== 'undefined'
      ? `${window.location.origin}/api/products/:slug/image`
      : '/api/products/:slug/image'
  );
  const [isGeneratingKey, setIsGeneratingKey] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [lastSyncInfo, setLastSyncInfo] = useState<{ at?: string; summary?: string } | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  const refreshAdminSessionToken = async (): Promise<boolean> => {
    try {
      const sRes = await fetch('/api/admin/session', { credentials: 'include' });
      const sData = await sRes.json().catch(() => null);
      if (sRes.ok && sData?.authenticated && sData?.token) {
        setAdminToken(sData.token);
        return true;
      }
    } catch {
      // ignore
    }
    setAdminToken('local-admin-session');
    return true;
  };

  const fetchSyncStatus = async () => {
    setIsLoadingConfig(true);
    try {
      let res = await fetch('/api/admin/sync/config', {
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      if (res.status === 401) {
        const refreshed = await refreshAdminSessionToken();
        if (refreshed) {
          res = await fetch('/api/admin/sync/config', {
            headers: getAdminAuthHeaders(),
            credentials: 'include',
          });
        }
      }
      if (!res.ok) return;
      const data: SyncStatusResponse = await res.json();
      if (typeof data?.hasApiKey !== 'boolean') return;
      setSourceUrl(data.sourceUrl || '');
      setHasSavedToken(Boolean(data.hasSourceToken));
      setHasApiKey(Boolean(data.hasApiKey));
      setApiKeySource(data.apiKeySource || 'none');
      setApiKeyMasked(data.apiKeyMasked || '');
      if (data.apiBaseUrl) setApiBaseUrl(data.apiBaseUrl);
      if (data.productsSyncEndpoint) setProductsSyncEndpoint(data.productsSyncEndpoint);
      if (data.productImageEndpointTemplate) setProductImageEndpoint(data.productImageEndpointTemplate);
      if (data.lastSyncAt || data.lastSyncSummary) {
        setLastSyncInfo({ at: data.lastSyncAt, summary: data.lastSyncSummary });
      }
    } catch {
      // ignore initial read errors
    } finally {
      setIsLoadingConfig(false);
    }
  };

  useEffect(() => {
    void fetchSyncStatus();
  }, []);

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveSourceConfig = async () => {
    setIsSavingConfig(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/sync/config', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({
          sourceUrl: sourceUrl.trim(),
          ...(sourceToken.trim() ? { sourceToken: sourceToken.trim() } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: data?.error || 'Could not save platform URL.' });
        return;
      }
      setHasSavedToken(Boolean(data.hasSourceToken));
      setSourceToken('');
      setFeedback({ type: 'success', text: 'Source platform URL and credentials saved safely on the server.' });
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Network error while saving settings.' });
    } finally {
      setIsSavingConfig(false);
    }
  };

  const handleClearSavedToken = async () => {
    setIsSavingConfig(true);
    try {
      const res = await fetch('/api/admin/sync/config', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ clearToken: true }),
      });
      if (res.ok) {
        setHasSavedToken(false);
        setSourceToken('');
        setFeedback({ type: 'info', text: 'Saved external platform auth token cleared.' });
      }
    } finally {
      setIsSavingConfig(false);
    }
  };

  const handlePullSync = async (companyOverride?: string) => {
    const rawCompany = companyOverride ?? (selectedCompany === 'custom' ? customCompany.trim() : selectedCompany);
    const targetCompany = rawCompany || 'all';

    if (!sourceUrl.trim()) {
      setFeedback({ type: 'error', text: 'Please enter your external platform API or JSON feed URL first.' });
      return;
    }

    if (companyOverride !== undefined) {
      setSelectedCompany(companyOverride);
    }

    setIsPulling(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/sync/pull', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({
          sourceUrl: sourceUrl.trim(),
          ...(sourceToken.trim() ? { sourceToken: sourceToken.trim() } : {}),
          company: targetCompany,
          mode: syncMode,
          mirrorImages,
          autoPublish,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: data?.error || 'Sync failed. Check your platform URL and response format.' });
        return;
      }

      if (sourceToken.trim()) {
        setHasSavedToken(true);
        setSourceToken('');
      }

      if (data.published) {
        await refreshCatalog();
        setFeedback({
          type: 'success',
          text: `Synced ${data.count} ${targetCompany === 'all' ? 'all-company' : targetCompany} models and saved ${data.mirroredImagesCount} images locally. Live catalog now has ${data.totalCatalogCount} models.`,
        });
      } else if (onStageModels && Array.isArray(data.models)) {
        onStageModels(data.models, targetCompany === 'all' ? undefined : targetCompany);
        setFeedback({
          type: 'success',
          text: `Fetched ${data.count} ${targetCompany === 'all' ? '' : targetCompany + ' '}models into Step 2 Review Table below (${data.mirroredImagesCount} images mirrored).`,
        });
      }

      void fetchSyncStatus();
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Failed to reach sync endpoint.' });
    } finally {
      setIsPulling(false);
    }
  };

  const handleGenerateApiKey = async () => {
    setIsGeneratingKey(true);
    setFeedback(null);
    try {
      let res = await fetch('/api/admin/sync/api-key/generate', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
      });
      if (res.status === 401) {
        const refreshed = await refreshAdminSessionToken();
        if (refreshed) {
          res = await fetch('/api/admin/sync/api-key/generate', {
            method: 'POST',
            headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
            credentials: 'include',
          });
        }
      }
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.apiKey) {
        setFeedback({
          type: 'error',
          text: data?.error || 'Could not generate API key. Please make sure the latest backend deployment is active or re-login to Admin.',
        });
        return;
      }
      setNewlyGeneratedKey(data.apiKey);
      setApiKeyMasked(data.apiKeyMasked || `${String(data.apiKey).slice(0, 12)}...${String(data.apiKey).slice(-4)}`);
      setHasApiKey(true);
      setApiKeySource('generated');
      if (data.apiBaseUrl) setApiBaseUrl(data.apiBaseUrl);
      if (data.productsSyncEndpoint) setProductsSyncEndpoint(data.productsSyncEndpoint);
      if (data.productImageEndpointTemplate) setProductImageEndpoint(data.productImageEndpointTemplate);
      setFeedback({
        type: 'success',
        text: 'New Sync API Key generated! Copy and save it below now (shown once for security).',
      });
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Error generating API key.' });
    } finally {
      setIsGeneratingKey(false);
    }
  };

  const handleRevokeApiKey = async () => {
    setIsGeneratingKey(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/sync/api-key/revoke', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        setNewlyGeneratedKey('');
        setHasApiKey(Boolean(data.hasApiKey));
        setApiKeySource(data.apiKeySource || 'none');
        setApiKeyMasked(data.apiKeyMasked || '');
        setFeedback({ type: 'info', text: 'Generated Sync API key revoked.' });
      }
    } finally {
      setIsGeneratingKey(false);
    }
  };

  const quickCompanies = [
    'Crown Electric',
    'Yadea',
    'Metro',
    'Evee',
    'Jinpeng',
    'United',
    'REVOO',
    'MS Jaguar',
    'Okla',
    'Jolta',
    'YJ Future',
  ];

  const sampleArrayPayload = JSON.stringify(
    [
      {
        slug: 'crown-flash-lfp',
        name: 'Crown Flash',
        brand: 'Crown Electric',
        category: 'Electric Scooter',
        price_pkr: 299000,
        motor: '2000W BLDC Motor',
        battery: '72V 32Ah Lithium LFP',
        range_km: '110-130 km',
        top_speed: '75 km/h',
        charging_time: '4 - 5 Hours',
        load_capacity_kg: 160,
        weight_kg: 92,
        security: 'NFC Keyless Start & Anti-Theft Alarm',
        brakes: 'Front & Rear Hydraulic Disc',
        colours: ['Matte Black', 'Pearl White', 'Racing Red'],
        extra_features: 'Reverse Gear, USB Fast Charging, Digital LCD Meter',
        closest_current_model: 'Crown Raftaar Pro',
        status: 'Available',
      },
    ],
    null,
    2
  );

  const activeKeyForSnippet = newlyGeneratedKey || apiKeyMasked || 'YOUR_API_KEY';

  const curlSyncSnippet = `curl -X POST "${productsSyncEndpoint}" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${activeKeyForSnippet}" \\
  -d '${sampleArrayPayload}'`;

  const curlImageSnippet = `curl -X POST "${productImageEndpoint.replace(':slug', 'crown-flash-lfp')}" \\
  -H "Authorization: Bearer ${activeKeyForSnippet}" \\
  -F "image=@./crown-flash.png"`;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-emerald-50 text-[#16A36A] text-[11px] font-bold mb-2">
            <Globe className="w-3.5 h-3.5" />
            <span>External Platform Integration</span>
          </div>
          <h2 className="text-lg font-black text-slate-900">
            Platform Sync &amp; Company-Wise API Connector
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Pull EV data &amp; images directly from your other platform with 1 click, or push from your platform using an API Key.
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setActiveSubTab('pull')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeSubTab === 'pull'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CloudDownload className="w-3.5 h-3.5 text-[#16A36A]" />
            <span>1-Click Pull Sync (Company-Wise)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('apikey')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeSubTab === 'apikey'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <KeyRound className="w-3.5 h-3.5 text-blue-600" />
            <span>Inbound Sync API Key</span>
          </button>
        </div>
      </div>

      {/* Status Alert */}
      {feedback && (
        <div
          className={`p-3.5 rounded-2xl border flex items-center gap-2.5 text-xs font-semibold ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : feedback.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-blue-50 border-blue-200 text-blue-900'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="ml-auto underline opacity-75 hover:opacity-100 cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* TAB 1: 1-CLICK PULL SYNC */}
      {activeSubTab === 'pull' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            <div className="lg:col-span-7 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-[#16A36A]" />
                <span>Your Other Platform API / JSON URL</span>
              </label>
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://your-platform.com/api/ev-models?company={company}"
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#16A36A]"
              />
              <p className="text-[11px] text-slate-500">
                Supports JSON arrays/objects or CSV feeds. Use optional <code className="bg-slate-200 px-1 rounded">{'{company}'}</code> placeholder for per-company API calls, or point to your full catalog JSON.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">
                  Optional Source Auth Token / Key
                </label>
                {hasSavedToken && (
                  <button
                    type="button"
                    onClick={handleClearSavedToken}
                    className="text-[10px] font-bold text-rose-600 hover:underline cursor-pointer"
                  >
                    Clear Saved Token
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type={showSourceToken ? 'text' : 'password'}
                    value={sourceToken}
                    onChange={(e) => setSourceToken(e.target.value)}
                    placeholder={hasSavedToken ? 'Saved securely on server (leave blank to keep)' : 'Bearer token or API key (if private)'}
                    className="w-full pl-3.5 pr-9 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#16A36A]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowSourceToken(!showSourceToken)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    title="Toggle visibility"
                  >
                    {showSourceToken ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isSavingConfig || isLoadingConfig}
                  onClick={handleSaveSourceConfig}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span>Save</span>
                </button>
              </div>
              <p className="text-[11px] text-slate-500">
                Credentials stay strictly on your backend server.
              </p>
            </div>
          </div>

          {/* Company & Sync Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Select Company / Brand to Sync:
              </label>
              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#16A36A] cursor-pointer"
              >
                <option value="all">All Companies (Full Platform Sync)</option>
                {availableBrands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
                <option value="custom">+ Custom Company Name...</option>
              </select>
              {selectedCompany === 'custom' && (
                <input
                  type="text"
                  value={customCompany}
                  onChange={(e) => setCustomCompany(e.target.value)}
                  placeholder="Enter exact brand name"
                  className="mt-2 w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Sync Update Mode:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSyncMode('replace')}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                    syncMode === 'replace'
                      ? 'bg-rose-50 border-rose-300 text-rose-800'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Replace Company
                </button>
                <button
                  type="button"
                  onClick={() => setSyncMode('append')}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                    syncMode === 'append'
                      ? 'bg-blue-50 border-blue-300 text-blue-800'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Append / Merge
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-2 bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-200/80">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mirrorImages}
                  onChange={(e) => setMirrorImages(e.target.checked)}
                  className="rounded accent-[#16A36A]"
                />
                <span>Download &amp; host images locally (/uploads/)</span>
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoPublish}
                  onChange={(e) => setAutoPublish(e.target.checked)}
                  className="rounded accent-[#16A36A]"
                />
                <span>1-Click Direct Live Publish (Skip Staging)</span>
              </label>
            </div>
          </div>

          {/* Quick Company 1-Click Buttons + Primary Sync Action */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-bold text-slate-500 mr-1 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                <span>Quick Sync:</span>
              </span>
              {quickCompanies.map((comp) => (
                <button
                  key={comp}
                  type="button"
                  disabled={isPulling}
                  onClick={() => void handlePullSync(comp)}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 hover:border-[#16A36A] hover:bg-emerald-50 hover:text-[#16A36A] text-[11px] font-bold text-slate-700 transition-colors cursor-pointer disabled:opacity-50"
                  title={`Sync ${comp} models now`}
                >
                  {comp}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={isPulling}
              onClick={() => void handlePullSync()}
              className="px-5 py-2.5 rounded-xl bg-[#16A36A] hover:bg-[#138e5b] text-white text-xs font-black flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50 shrink-0"
            >
              {isPulling ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <CloudDownload className="w-4 h-4" />
              )}
              <span>
                {isPulling
                  ? 'Syncing Data & Images...'
                  : selectedCompany === 'all'
                  ? 'Sync All Companies Now'
                  : `Sync ${selectedCompany === 'custom' ? customCompany || 'Company' : selectedCompany} Now`}
              </span>
            </button>
          </div>

          {lastSyncInfo?.summary && (
            <div className="text-[11px] text-slate-500 flex items-center gap-2 pt-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>
                Last Sync: <strong className="text-slate-700">{lastSyncInfo.summary}</strong>
                {lastSyncInfo.at ? ` (${new Date(lastSyncInfo.at).toLocaleString()})` : ''}
              </span>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: INBOUND SYNC API KEY */}
      {activeSubTab === 'apikey' && (
        <div className="space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-black text-slate-900 flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-blue-600" />
                <span>Website Inbound Sync API Key</span>
                {hasApiKey && (
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                    {apiKeySource === 'env' ? 'Configured via Env Secret' : 'Active'}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">
                Use this key inside your other platform to push EV models and images company-wise straight to this website.
              </p>
              {hasApiKey && (apiKeyMasked || newlyGeneratedKey) && (
                <div className="text-xs font-mono text-slate-700 pt-1">
                  Active Key: <span className="font-bold">{newlyGeneratedKey || apiKeyMasked}</span>
                </div>
              )}
              {hasApiKey && !newlyGeneratedKey && apiKeyMasked && (
                <div className="text-[11px] text-amber-700 pt-0.5">
                  Full key is hidden after reload for security. Click <strong>Regenerate API Key</strong> if you need a new copyable key.
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={isGeneratingKey}
                onClick={handleGenerateApiKey}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
              >
                {isGeneratingKey ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <KeyRound className="w-3.5 h-3.5" />}
                <span>{hasApiKey ? 'Regenerate API Key' : 'Generate API Key'}</span>
              </button>

              {hasApiKey && apiKeySource === 'generated' && (
                <button
                  type="button"
                  disabled={isGeneratingKey}
                  onClick={handleRevokeApiKey}
                  className="px-3 py-2 rounded-xl border border-rose-200 bg-white hover:bg-rose-50 text-rose-700 text-xs font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  title="Revoke generated API key"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Revoke</span>
                </button>
              )}
            </div>
          </div>

          {/* Newly Generated Plaintext Key (Shown Once) */}
          {newlyGeneratedKey && (
            <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-2">
              <div className="text-xs font-black text-emerald-900">
                Copy Your New Sync API Key Now (Shown Only Once):
              </div>
              <div className="flex items-center gap-2 bg-white border border-emerald-200 rounded-xl px-3 py-2">
                <code className="text-xs font-mono font-bold text-slate-900 truncate flex-1">
                  {newlyGeneratedKey}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy('newkey', newlyGeneratedKey)}
                  className="px-3 py-1 rounded-lg bg-[#16A36A] hover:bg-[#138e5b] text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copiedId === 'newkey' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'newkey' ? 'Copied' : 'Copy Key'}</span>
                </button>
              </div>
            </div>
          )}

          {/* API Base URL */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                1. API Base URL
              </div>
              <div className="font-mono text-xs font-bold text-slate-900 mt-0.5 break-all">
                {apiBaseUrl}
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('baseurl', apiBaseUrl)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shrink-0"
            >
              {copiedId === 'baseurl' ? <Check className="w-3.5 h-3.5 text-[#16A36A]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedId === 'baseurl' ? 'Copied' : 'Copy Base URL'}</span>
            </button>
          </div>

          {/* Endpoint Cards: Product Sync + Image Upload */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black text-slate-800">
                  2. Product Sync Endpoint (Create / Update by slug)
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('curl-sync', curlSyncSnippet)}
                  className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copiedId === 'curl-sync' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'curl-sync' ? 'Copied' : 'Copy cURL'}</span>
                </button>
              </div>
              <div className="bg-slate-900 text-emerald-300 font-mono text-[11px] p-2.5 rounded-xl break-all">
                POST /api/products/sync
              </div>
              <div className="text-[11px] text-slate-600 space-y-1">
                <div>Auth: <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono">Authorization: Bearer &lt;API_KEY&gt;</code></div>
                <div className="text-slate-500">
                  Unique <code className="bg-slate-100 px-1 rounded">slug</code> deduplicates automatically and returns <code className="bg-slate-100 px-1 rounded">created</code> or <code className="bg-slate-100 px-1 rounded">updated</code> per item.
                </div>
              </div>
              <pre className="bg-slate-900 text-slate-100 font-mono text-[10px] p-3 rounded-xl overflow-x-auto max-h-52">
                {curlSyncSnippet}
              </pre>
            </div>

            <div className="border border-slate-200 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black text-slate-800">
                  3. Image Upload Endpoint (Transparent PNG Multipart)
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('curl-img', curlImageSnippet)}
                  className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copiedId === 'curl-img' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'curl-img' ? 'Copied' : 'Copy cURL'}</span>
                </button>
              </div>
              <div className="bg-slate-900 text-emerald-300 font-mono text-[11px] p-2.5 rounded-xl break-all">
                POST /api/products/:slug/image
              </div>
              <div className="text-[11px] text-slate-600 space-y-1">
                <div>Auth: <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono">Authorization: Bearer &lt;API_KEY&gt;</code></div>
                <div className="flex items-center gap-1 text-slate-500">
                  <ArrowRight className="w-3 h-3 text-[#16A36A] shrink-0" />
                  <span>Body: <code className="bg-slate-100 px-1 rounded">multipart/form-data</code> field <code className="bg-slate-100 px-1 rounded">image</code> (PNG, max 5 MB).</span>
                </div>
              </div>
              <pre className="bg-slate-900 text-slate-100 font-mono text-[10px] p-3 rounded-xl overflow-x-auto">
                {curlImageSnippet}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
