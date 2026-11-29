import React, { useState, useEffect, useMemo } from 'react';
import {
  Phone,
  PhoneCall,
  Mail,
  MessageCircle,
  Search,
  RefreshCw,
  CheckCircle2,
  Clock,
  Trash2,
  Plus,
  X,
  Save,
  UserCheck,
  AlertCircle,
} from 'lucide-react';
import { getAdminAuthHeaders } from '../../utils/authHeaders';

export interface CallInquiryRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  receivedAt: string;
  deliveredTo: string[];
  status: 'logged' | 'dispatched' | 'called' | 'resolved';
  adminNote?: string;
  updatedAt?: string;
  source?: 'website' | 'admin-manual';
}

interface AdminCallRequestsPanelProps {
  onPendingCountChange?: (count: number) => void;
  onAuthExpired?: () => void;
}

function formatPkPhoneForWhatsApp(phone?: string): string | null {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, '');
  if (!digits) return null;
  if (digits.startsWith('92')) return digits;
  if (digits.startsWith('0')) return `92${digits.slice(1)}`;
  return digits.length >= 10 ? `92${digits}` : digits;
}

export const AdminCallRequestsPanel: React.FC<AdminCallRequestsPanelProps> = ({
  onPendingCountChange,
  onAuthExpired,
}) => {
  const [inquiries, setInquiries] = useState<CallInquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'called' | 'resolved'>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  // Manual Call Request form
  const [showAddForm, setShowAddForm] = useState(false);
  const [callerName, setCallerName] = useState('');
  const [callerPhone, setCallerPhone] = useState('');
  const [callerEmail, setCallerEmail] = useState('');
  const [callerSubject, setCallerSubject] = useState('EV Purchase Callback');
  const [callerMessage, setCallerMessage] = useState('');
  const [savingNew, setSavingNew] = useState(false);

  const syncPendingCount = (list: CallInquiryRecord[]) => {
    const pending = list.filter((i) => i.status === 'logged' || i.status === 'dispatched').length;
    onPendingCountChange?.(pending);
  };

  const fetchInquiries = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact/inquiries', {
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      if (res.status === 401) {
        onAuthExpired?.();
        return;
      }
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.ok && isJson) {
        const data = await res.json();
        const list: CallInquiryRecord[] = Array.isArray(data?.inquiries) ? data.inquiries : [];
        setInquiries(list);
        syncPendingCount(list);
        const notes: Record<string, string> = {};
        list.forEach((item) => {
          notes[item.id] = item.adminNote || '';
        });
        setNoteDrafts(notes);
      } else {
        setError('Unable to load call requests from server.');
      }
    } catch {
      setError('Network error while loading user call requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const stats = useMemo(() => {
    const total = inquiries.length;
    const pending = inquiries.filter((i) => i.status === 'logged' || i.status === 'dispatched').length;
    const called = inquiries.filter((i) => i.status === 'called').length;
    const resolved = inquiries.filter((i) => i.status === 'resolved').length;
    return { total, pending, called, resolved };
  }, [inquiries]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((item) => {
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'pending' && (item.status === 'logged' || item.status === 'dispatched')) ||
        item.status === statusFilter;

      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.phone || '').toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);

      return matchesStatus && matchesSearch;
    });
  }, [inquiries, search, statusFilter]);

  const handleUpdateInquiry = async (
    id: string,
    payload: { status?: CallInquiryRecord['status']; adminNote?: string }
  ) => {
    setBusyId(id);
    setError('');
    try {
      const res = await fetch(`/api/contact/inquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        onAuthExpired?.();
        return;
      }
      if (res.ok) {
        const data = await res.json();
        const updated: CallInquiryRecord = data.inquiry;
        setInquiries((prev) => {
          const next = prev.map((item) => (item.id === id ? updated : item));
          syncPendingCount(next);
          return next;
        });
      } else {
        const err = await res.json().catch(() => ({}));
        setError(err.error || 'Failed to update inquiry.');
      }
    } catch {
      setError('Server error while updating call request.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    setBusyId(id);
    setError('');
    try {
      const res = await fetch(`/api/contact/inquiries/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      if (res.status === 401) {
        onAuthExpired?.();
        return;
      }
      if (res.ok) {
        setInquiries((prev) => {
          const next = prev.filter((item) => item.id !== id);
          syncPendingCount(next);
          return next;
        });
      }
    } catch {
      setError('Failed to delete inquiry.');
    } finally {
      setBusyId(null);
    }
  };

  const handleManualCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!callerName.trim() || !callerPhone.trim()) return;
    setSavingNew(true);
    setError('');
    try {
      const res = await fetch('/api/contact/inquiries/manual', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({
          name: callerName,
          phone: callerPhone,
          email: callerEmail,
          subject: callerSubject,
          message: callerMessage,
          status: 'logged',
        }),
      });
      if (res.status === 401) {
        onAuthExpired?.();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.inquiry) {
        setInquiries((prev) => {
          const next = [data.inquiry, ...prev];
          syncPendingCount(next);
          return next;
        });
        setCallerName('');
        setCallerPhone('');
        setCallerEmail('');
        setCallerMessage('');
        setShowAddForm(false);
      } else {
        setError(data.error || 'Could not log call request.');
      }
    } catch {
      setError('Server error while adding manual call request.');
    } finally {
      setSavingNew(false);
    }
  };

  const getStatusMeta = (status: CallInquiryRecord['status']) => {
    switch (status) {
      case 'called':
        return { dot: 'bg-blue-500', text: 'text-blue-700', label: 'Called Back' };
      case 'resolved':
        return { dot: 'bg-emerald-500', text: 'text-emerald-700', label: 'Resolved' };
      case 'dispatched':
        return { dot: 'bg-amber-500', text: 'text-amber-700', label: 'Awaiting Callback' };
      default:
        return { dot: 'bg-amber-500', text: 'text-amber-700', label: 'Pending Callback' };
    }
  };

  return (
    <div className="space-y-5">
      {/* KPI Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Total Call Requests</span>
            <Phone className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-1 tabular-nums">{stats.total}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Website &amp; phone inquiries</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="flex items-center justify-between text-amber-700 text-xs font-semibold">
            <span>Pending Callback</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-1 tabular-nums">{stats.pending}</div>
          <div className="text-[11px] text-amber-700 mt-0.5 font-medium">Needs follow-up call</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="flex items-center justify-between text-blue-700 text-xs font-semibold">
            <span>Called Back</span>
            <PhoneCall className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-1 tabular-nums">{stats.called}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Customer contacted</div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <div className="flex items-center justify-between text-emerald-700 text-xs font-semibold">
            <span>Resolved</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-1 tabular-nums">{stats.resolved}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Completed inquiries</div>
        </div>
      </div>

      {/* Action Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: `All (${stats.total})` },
            { id: 'pending', label: `Pending (${stats.pending})` },
            { id: 'called', label: `Called (${stats.called})` },
            { id: 'resolved', label: `Resolved (${stats.resolved})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, ticket..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{showAddForm ? 'Close Form' : 'Log Call Request'}</span>
          </button>

          <button
            type="button"
            onClick={fetchInquiries}
            disabled={loading}
            className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
            title="Refresh inquiries"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Manual Call Log Form */}
      {showAddForm && (
        <form
          onSubmit={handleManualCreate}
          className="bg-white border border-blue-200 rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">Log Inbound Call / WhatsApp Callback Request</h3>
              <p className="text-xs text-slate-500">Record a user who called or messaged for dealership, fleet, or calculator support.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Caller Name *</label>
              <input
                type="text"
                required
                value={callerName}
                onChange={(e) => setCallerName(e.target.value)}
                placeholder="e.g. Bilal Ahmed"
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Phone / WhatsApp *</label>
              <input
                type="tel"
                required
                value={callerPhone}
                onChange={(e) => setCallerPhone(e.target.value)}
                placeholder="0300-1234567"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Email (Optional)</label>
              <input
                type="email"
                value={callerEmail}
                onChange={(e) => setCallerEmail(e.target.value)}
                placeholder="caller@gmail.com"
                className="w-full px-3 py-2 rounded-xl border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Inquiry Topic</label>
              <select
                value={callerSubject}
                onChange={(e) => setCallerSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              >
                <option value="EV Purchase Callback">EV Purchase Callback</option>
                <option value="VIP Subscription Support">VIP Subscription Support</option>
                <option value="Dealer / Showroom Listing">Dealer / Showroom Listing</option>
                <option value="Solar & Charger Setup">Solar &amp; Charger Setup</option>
                <option value="General EV Inquiry">General EV Inquiry</option>
              </select>
            </div>
          </div>

          <div className="text-xs">
            <label className="block font-bold text-slate-700 mb-1">Call Summary / User Question</label>
            <textarea
              rows={2}
              value={callerMessage}
              onChange={(e) => setCallerMessage(e.target.value)}
              placeholder="Write what the user asked about (e.g. Wants quote for Evee Gen-Z in Lahore)..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingNew}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
            >
              {savingNew ? 'Saving...' : 'Save Call Request'}
            </button>
          </div>
        </form>
      )}

      {/* Requests List */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-slate-900">
            User Call &amp; Contact Queue ({filtered.length})
          </h3>
          <span className="text-[11px] font-mono text-slate-500">inquiries.json</span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <UserCheck className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-700">No call requests found</p>
            <p className="text-xs text-slate-500">
              Contact form submissions from visitors and manually logged phone callbacks appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filtered.map((item) => {
              const meta = getStatusMeta(item.status);
              const waNumber = formatPkPhoneForWhatsApp(item.phone);
              const waUrl = waNumber
                ? `https://wa.me/${waNumber}?text=${encodeURIComponent(
                    `Assalam-o-Alaikum ${item.name}, following up on your goinfoEV inquiry (#${item.id}) regarding "${item.subject}".`
                  )}`
                : null;

              return (
                <div key={item.id} className="p-4 sm:p-5 space-y-3 hover:bg-slate-50/70 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="font-extrabold text-slate-900 text-sm">{item.name}</span>
                        <span className="text-slate-300">·</span>
                        <span className={`inline-flex items-center gap-1.5 font-bold ${meta.text}`}>
                          <span className={`w-2 h-2 rounded-full ${meta.dot}`} />
                          <span>{meta.label}</span>
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="font-mono text-[11px] text-slate-500">#{item.id}</span>
                        <span className="text-slate-300">·</span>
                        <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                          {new Date(item.receivedAt).toLocaleString('en-PK', {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                        <span className="font-bold text-slate-800">{item.subject}</span>
                        {item.phone && (
                          <span className="font-mono text-slate-700 flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-blue-600" />
                            <span>{item.phone}</span>
                          </span>
                        )}
                        {item.email && !item.email.endsWith('.local') && (
                          <span className="flex items-center gap-1 text-slate-600">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            <span>{item.email}</span>
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200/80 rounded-xl p-3 leading-relaxed">
                        {item.message}
                      </p>
                    </div>

                    {/* Quick Reach & Status Actions */}
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {item.phone && (
                        <a
                          href={`tel:${item.phone.replace(/[^\d+]/g, '')}`}
                          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          <span>Call Now</span>
                        </a>
                      )}

                      {waUrl && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      )}

                      <select
                        value={item.status}
                        disabled={busyId === item.id}
                        onChange={(e) =>
                          handleUpdateInquiry(item.id, {
                            status: e.target.value as CallInquiryRecord['status'],
                          })
                        }
                        className="px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
                      >
                        <option value="logged">Pending Callback</option>
                        <option value="dispatched">Dispatched</option>
                        <option value="called">Called Back</option>
                        <option value="resolved">Resolved</option>
                      </select>

                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleDeleteInquiry(item.id)}
                        className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Delete request"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Admin Callback Note */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={noteDrafts[item.id] ?? item.adminNote ?? ''}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      placeholder="Add internal callback note (e.g. Spoke at 4 PM, interested in Crown Surge)..."
                      className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() =>
                        handleUpdateInquiry(item.id, {
                          adminNote: noteDrafts[item.id] ?? '',
                        })
                      }
                      className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5 text-blue-600" />
                      <span>Save Note</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
