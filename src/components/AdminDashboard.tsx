import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  DollarSign, 
  Search, 
  Filter, 
  RefreshCw, 
  Phone, 
  Mail, 
  CreditCard, 
  Copy, 
  Check, 
  Trash2, 
  PlusCircle, 
  Lock, 
  Unlock, 
  RotateCcw,
  Sparkles,
  ChevronDown,
  Settings,
  Building2,
  Save,
  MessageCircle,
  AlertCircle,
  FileSpreadsheet,
  Eye,
  EyeOff,
  KeyRound,
  ArrowLeft,
  Send,
  BookOpen,
  FileText,
  Wallet,
  Database,
  CloudUpload,
  CloudDownload,
  Download,
  Server
} from 'lucide-react';
import { UserSubscription, SubscriptionStats, PaymentConfig } from '../types/subscription';
import { AdminFleetManager } from './AdminFleetManager';
import { AdminBlogsPanel } from './admin/AdminBlogsPanel';
import { AdminGuidesPanel } from './admin/AdminGuidesPanel';
import { useCatalog } from '../context/CatalogContext';
import { ErrorBoundary } from './ErrorBoundary';
import {
  downloadTextFile,
  fetchBlogsStateFromServer,
  fetchGuidesStateFromServer,
  mergeBlogsList,
  mergeGuidesList,
  notifyContentUpdated,
} from '../utils/contentStore';
import {
  clearAdminToken,
  getAdminAuthHeaders,
  getAdminToken,
  getLocalRecoveryEmail,
  hasLocalAdminPasscode,
  saveLocalAdminPasscode,
  saveLocalRecoveryEmail,
  setAdminToken,
  verifyLocalAdminPasscode,
} from '../utils/authHeaders';
import { getLocalUsersDb, saveLocalUsersDb } from '../context/SubscriptionContext';

interface DbSyncCounts {
  evModels: number;
  customBlogs: number;
  customGuides: number;
  inquiries: number;
  subscriptions: number;
}

interface MysqlStatusResponse {
  configured: boolean;
  connected: boolean;
  schemaReady: boolean;
  targetLabel: string;
  latencyMs?: number | null;
  checkedAt?: string;
  localCounts: DbSyncCounts;
  remoteCounts: DbSyncCounts;
  lastSync: {
    at: string;
    summary: string;
    direction: 'push' | 'pull' | 'auto';
  } | null;
  error: string;
  schemaSql: string;
}

function computeStatsFromList(list: UserSubscription[]): SubscriptionStats {
  return {
    totalUsers: list.length,
    totalRequests: list.filter((s) => s.status !== 'free').length,
    pendingCount: list.filter((s) => s.status === 'pending').length,
    approvedCount: list.filter((s) => s.status === 'approved').length,
    disallowedCount: list.filter((s) => s.status === 'disallowed').length,
    totalRevenuePKR: list
      .filter((s) => s.status === 'approved')
      .reduce((sum, s) => sum + (s.amount || 499), 0),
  };
}

export const AdminDashboard: React.FC = () => {
  const { totalCount } = useCatalog();

  // Admin authentication state (verified against server HMAC session)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [checkingSession, setCheckingSession] = useState<boolean>(true);
  const [adminPin, setAdminPin] = useState('');
  const [adminEmail, setAdminEmail] = useState(() => localStorage.getItem('goinfoev_admin_email') || 'admin@goinfoev.com');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPin, setSignupPin] = useState('');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [showAdminPin, setShowAdminPin] = useState(false);
  const [pinError, setPinError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Forgot Passcode / Gmail OTP Recovery states
  const [authView, setAuthView] = useState<'login' | 'forgot' | 'reset'>('login');
  const [recoveryMaskedEmail, setRecoveryMaskedEmail] = useState('Ha******94@gmail.com');
  const [smtpConfigured, setSmtpConfigured] = useState<boolean | null>(null);
  const [recoveryEmailInput, setRecoveryEmailInput] = useState('');
  const [recoveryOtp, setRecoveryOtp] = useState('');
  const [newPasscodeInput, setNewPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [showNewPasscode, setShowNewPasscode] = useState(false);
  const [recoveryLoading, setRecoveryLoading] = useState(false);
  const [recoveryError, setRecoveryError] = useState('');
  const [recoveryNotice, setRecoveryNotice] = useState('');
  const [smtpMissingHelp, setSmtpMissingHelp] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  // Authenticated Admin Security Modal states
  const [hasCustomPasscode, setHasCustomPasscode] = useState(true);
  const [securityModalOpen, setSecurityModalOpen] = useState(false);
  const [secCurrentPasscode, setSecCurrentPasscode] = useState('');
  const [secNewPasscode, setSecNewPasscode] = useState('');
  const [secConfirmPasscode, setSecConfirmPasscode] = useState('');
  const [secRecoveryEmail, setSecRecoveryEmail] = useState('');
  const [secSmtpConfigured, setSecSmtpConfigured] = useState(false);
  const [secLoading, setSecLoading] = useState(false);
  const [secError, setSecError] = useState('');
  const [secSuccess, setSecSuccess] = useState('');
  const [showSecPasscodes, setShowSecPasscodes] = useState(false);

  // Left Vertical Sidebar Menu Tabs
  type AdminSidebarTab =
    | 'fleet-csv'
    | 'payment-system'
    | 'blogs-panel'
    | 'guides-panel'
    | 'mysql-sync';

  const [adminTab, setAdminTab] = useState<AdminSidebarTab>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const sub = params.get('subtab') || params.get('view');
      if (sub === 'users' || sub === 'payment' || sub === 'payments' || sub === 'settings') {
        return 'payment-system';
      }
      if (sub === 'blogs') return 'blogs-panel';
      if (sub === 'guides') return 'guides-panel';
      if (sub === 'sync' || sub === 'cloud' || sub === 'mysql' || sub === 'hostinger' || sub === 'database') return 'mysql-sync';
    }
    return 'fleet-csv';
  });

  const [paymentSubTab, setPaymentSubTab] = useState<'approvals' | 'accounts'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const sub = params.get('subtab') || params.get('view');
      if (sub === 'payment' || sub === 'settings' || sub === 'accounts') return 'accounts';
    }
    return 'approvals';
  });

  // Live sidebar counters
  const [liveBlogsCount, setLiveBlogsCount] = useState<number>(0);
  const [liveGuidesCount, setLiveGuidesCount] = useState<number>(0);

  // Hostinger MySQL Database Sync state
  const [mysqlStatus, setMysqlStatus] = useState<MysqlStatusResponse | null>(null);
  const [mysqlLoading, setMysqlLoading] = useState<boolean>(false);
  const [mysqlBusy, setMysqlBusy] = useState<'push' | 'pull' | null>(null);
  const [mysqlNotice, setMysqlNotice] = useState<string>('');
  const [mysqlError, setMysqlError] = useState<string>('');
  const [showMysqlSchema, setShowMysqlSchema] = useState<boolean>(false);
  const [exportingKey, setExportingKey] = useState<string | null>(null);

  // Data states
  const [subscriptions, setSubscriptions] = useState<UserSubscription[]>([]);
  const [stats, setStats] = useState<SubscriptionStats>({
    totalUsers: 0,
    totalRequests: 0,
    pendingCount: 0,
    approvedCount: 0,
    disallowedCount: 0,
    totalRevenuePKR: 0
  });
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'disallowed'>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Payment Settings Configuration state
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>({
    easypaisa: {
      title: 'goinfoEV / Hamdan Mirza',
      number: '0300-7394000',
      instructions: 'Send exact amount via EasyPaisa App or USSD *786# and paste TRX ID here.',
      enabled: true
    },
    jazzcash: {
      title: 'goinfoEV / Hamdan Mirza',
      number: '0300-7394000',
      instructions: 'Send via JazzCash App or *786# mobile account, then copy the 12-digit TID.',
      enabled: true
    },
    bank: {
      bankName: 'Meezan Bank Ltd. (Raast Supported)',
      title: 'goinfoEV Pakistan',
      accountNumber: '0102-0109283741',
      iban: 'PK64MEZN0000123456789012',
      instructions: 'Transfer to Meezan Bank or send via Raast ID with instant confirmation.',
      enabled: true
    },
    pricing: {
      monthlyPKR: 499,
      annualPKR: 2499,
      maxFreeUses: 7
    },
    supportPhone: '0300-7394000',
    supportWhatsApp: '0300-7394000'
  });
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSuccess, setSettingsSuccess] = useState('');
  const [settingsError, setSettingsError] = useState('');

  // Manual Add User Modal
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserIdentifier, setNewUserIdentifier] = useState('');
  const [newUserPlan, setNewUserPlan] = useState<'monthly' | 'annual'>('monthly');
  const [newUserPaymentMethod, setNewUserPaymentMethod] = useState<'easypaisa' | 'jazzcash' | 'bank'>('easypaisa');
  const [newUserTrxId, setNewUserTrxId] = useState('');

  useEffect(() => {
    let active = true;
    const verifySession = async () => {
      hasLocalAdminPasscode();
      try {
        const res = await fetch('/api/admin/session', {
          headers: getAdminAuthHeaders(),
          credentials: 'include',
        });
        const isJson = res.headers.get('content-type')?.includes('application/json');
        if (res.ok && isJson) {
          const data = await res.json();
          if (active) {
            setHasCustomPasscode(Boolean(data.passcodeConfigured ?? true));
            if (data.needsInitialSetup) {
              setAuthMode('signup');
            }
            if (data.authenticated) {
              if (data.token) {
                setAdminToken(data.token);
              }
              setIsAuthenticated(true);
              setCheckingSession(false);
              return;
            }
          }
        } else if (!isJson) {
          // Static hosting fallback when /api/admin/session is not mounted
          if (active) {
            setHasCustomPasscode(true);
            if (Boolean(getAdminToken())) {
              setIsAuthenticated(true);
              setCheckingSession(false);
              return;
            }
          }
        }
      } catch {
        // Offline / static fallback
        if (active) {
          setHasCustomPasscode(true);
          if (Boolean(getAdminToken())) {
            setIsAuthenticated(true);
            setCheckingSession(false);
            return;
          }
        }
      }
      if (active) {
        clearAdminToken();
        setIsAuthenticated(false);
        setCheckingSession(false);
      }
    };
    verifySession();
    const handleUnauthorized = () => {
      if (!active) return;
      clearAdminToken();
      setIsAuthenticated(false);
      setPinError('Your admin session expired. Please sign in again to save changes.');
    };
    window.addEventListener('goinfoev-admin-unauthorized', handleUnauthorized);
    return () => {
      active = false;
      window.removeEventListener('goinfoev-admin-unauthorized', handleUnauthorized);
    };
  }, []);

  const fetchSubscriptions = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/subscriptions', {
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.status === 401 && isJson) {
        clearAdminToken();
        setIsAuthenticated(false);
        return;
      }
      if (res.ok && isJson) {
        const data = await res.json();
        const serverList: UserSubscription[] = data.subscriptions || [];
        setSubscriptions(serverList);
        if (data.stats) {
          setStats(data.stats);
        }
        return;
      }
    } catch {
      // Fall through to local DB
    } finally {
      setLoading(false);
    }

    // Fallback to local users DB (for Vercel static hosting)
    const localList = getLocalUsersDb();
    setSubscriptions(localList);
    setStats(computeStatsFromList(localList));
  };

  const fetchPaymentConfig = async () => {
    try {
      const res = await fetch('/api/payment-config');
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.ok && isJson) {
        const data = await res.json();
        if (data && typeof data === 'object') {
          setPaymentConfig(data);
        }
      }
    } catch {
      // Use default payment config
    }
  };

  const fetchSidebarSummaryCounts = async () => {
    try {
      const [blogsState, guidesState] = await Promise.all([
        fetchBlogsStateFromServer(),
        fetchGuidesStateFromServer(),
      ]);

      setLiveBlogsCount(mergeBlogsList(blogsState).length);
      setLiveGuidesCount(mergeGuidesList('all', guidesState).length);
    } catch {
      // ignore summary fetch error
    }
  };

  const fetchMysqlStatus = async () => {
    setMysqlLoading(true);
    try {
      const res = await fetch('/api/admin/mysql/status', {
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.status === 401 && isJson) {
        clearAdminToken();
        setIsAuthenticated(false);
        return;
      }
      if (res.ok && isJson) {
        const data = await res.json();
        setMysqlStatus(data);
      } else {
        setMysqlStatus((prev) => ({
          configured: prev?.configured ?? false,
          connected: false,
          schemaReady: false,
          targetLabel: prev?.targetLabel ?? '',
          latencyMs: null,
          checkedAt: new Date().toISOString(),
          localCounts: prev?.localCounts ?? {
            evModels: totalCount,
            customBlogs: liveBlogsCount,
            customGuides: liveGuidesCount,
            inquiries: 0,
            subscriptions: subscriptions.length,
          },
          remoteCounts: prev?.remoteCounts ?? {
            evModels: 0,
            customBlogs: 0,
            customGuides: 0,
            inquiries: 0,
            subscriptions: 0,
          },
          lastSync: prev?.lastSync ?? null,
          error: `Hostinger MySQL status endpoint unavailable (HTTP ${res.status}).`,
          schemaSql: prev?.schemaSql ?? '',
        }));
      }
    } catch (err: any) {
      setMysqlStatus((prev) => ({
        configured: prev?.configured ?? false,
        connected: false,
        schemaReady: false,
        targetLabel: prev?.targetLabel ?? '',
        latencyMs: null,
        checkedAt: new Date().toISOString(),
        localCounts: prev?.localCounts ?? {
          evModels: totalCount,
          customBlogs: liveBlogsCount,
          customGuides: liveGuidesCount,
          inquiries: 0,
          subscriptions: subscriptions.length,
        },
        remoteCounts: prev?.remoteCounts ?? {
          evModels: 0,
          customBlogs: 0,
          customGuides: 0,
          inquiries: 0,
          subscriptions: 0,
        },
        lastSync: prev?.lastSync ?? null,
        error: err?.message || 'Unable to reach server to check MySQL connection.',
        schemaSql: prev?.schemaSql ?? '',
      }));
    } finally {
      setMysqlLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchSubscriptions();
      fetchPaymentConfig();
      fetchSidebarSummaryCounts();
      fetchMysqlStatus();
    }
  }, [isAuthenticated]);

  const handlePushToMysql = async () => {
    setMysqlBusy('push');
    setMysqlNotice('');
    setMysqlError('');
    try {
      const res = await fetch('/api/admin/mysql/push', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.status === 401 && isJson) {
        handleAdminUnauthorized();
        return;
      }
      const data = isJson ? await res.json().catch(() => null) : null;
      if (!res.ok || !data?.success) {
        setMysqlError(
          data?.error || 'Could not push data to Hostinger MySQL. Verify MYSQL_* environment variables.'
        );
        await fetchMysqlStatus();
        return;
      }
      if (data.status) {
        setMysqlStatus(data.status);
      } else {
        await fetchMysqlStatus();
      }
      setMysqlNotice(
        `Saved full live database into Hostinger MySQL (${data.summary || 'all tables synced'}). Future deploys will keep this data.`
      );
    } catch (err: any) {
      setMysqlError(err?.message || 'Network error while pushing data to Hostinger MySQL.');
    } finally {
      setMysqlBusy(null);
    }
  };

  const handlePullFromMysql = async () => {
    setMysqlBusy('pull');
    setMysqlNotice('');
    setMysqlError('');
    try {
      const res = await fetch('/api/admin/mysql/pull', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.status === 401 && isJson) {
        handleAdminUnauthorized();
        return;
      }
      const data = isJson ? await res.json().catch(() => null) : null;
      if (!res.ok || !data?.success) {
        setMysqlError(
          data?.error || 'Could not pull data from Hostinger MySQL. Verify your MySQL connection first.'
        );
        await fetchMysqlStatus();
        return;
      }

      try {
        localStorage.removeItem('pakev_catalog_meta_v3');
        localStorage.removeItem('pakev_custom_catalog_v7');
        localStorage.removeItem('goinfoev_custom_blogs_v1');
        localStorage.removeItem('goinfoev_custom_guides_v1');
      } catch {
        // ignore storage errors
      }

      window.dispatchEvent(new CustomEvent('goinfoev-catalog-refresh', { detail: { clearMeta: true } }));
      notifyContentUpdated();

      await Promise.all([
        fetchSubscriptions(),
        fetchPaymentConfig(),
        fetchSidebarSummaryCounts(),
      ]);

      if (data.status) {
        setMysqlStatus(data.status);
      } else {
        await fetchMysqlStatus();
      }
      setMysqlNotice(
        `${data.summary || 'Pulled latest data from Hostinger MySQL'} and refreshed the live website.`
      );
    } catch (err: any) {
      setMysqlError(err?.message || 'Network error while pulling data from Hostinger MySQL.');
    } finally {
      setMysqlBusy(null);
    }
  };

  const handleDownloadMysqlSchema = () => {
    if (!mysqlStatus?.schemaSql) return;
    downloadTextFile('hostinger_mysql_schema.sql', mysqlStatus.schemaSql, 'application/sql;charset=utf-8');
  };

  const handleExportDatabase = async (format: 'json' | 'sql', tableName?: string) => {
    const busyId = `${tableName || 'all'}:${format}`;
    setExportingKey(busyId);
    setMysqlNotice('');
    setMysqlError('');
    try {
      const qs = new URLSearchParams({ format });
      if (tableName) {
        qs.set('tables', tableName);
      }
      const res = await fetch(`/api/admin/mysql/export?${qs.toString()}`, {
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.status === 401 && contentType.includes('application/json')) {
        handleAdminUnauthorized();
        return;
      }
      if (!res.ok) {
        const errData = contentType.includes('application/json')
          ? await res.json().catch(() => null)
          : null;
        setMysqlError(errData?.error || `Failed to export ${format.toUpperCase()} dump (HTTP ${res.status}).`);
        return;
      }

      const rawText = await res.text();
      if (contentType.includes('text/html')) {
        setMysqlError('Server export endpoint returned HTML instead of a database file. Verify backend server is running.');
        return;
      }

      const dateStamp = new Date().toISOString().slice(0, 10);
      const fallbackName = `goinfoev-${tableName || 'all-tables'}-${dateStamp}.${format}`;
      const disp = res.headers.get('content-disposition') || '';
      const matched = disp.match(/filename="([^"]+)"/i);
      const safeFileName = matched?.[1]?.replace(/[^a-zA-Z0-9._-]/g, '_') || fallbackName;

      downloadTextFile(
        safeFileName,
        rawText,
        format === 'sql' ? 'application/sql;charset=utf-8' : 'application/json;charset=utf-8'
      );
      setMysqlNotice(
        `Exported ${tableName ? `table "${tableName}"` : 'all 6 database tables'} as ${format.toUpperCase()} (${safeFileName}).`
      );
    } catch (err: any) {
      setMysqlError(err?.message || `Network error while exporting ${format.toUpperCase()} dump.`);
    } finally {
      setExportingKey(null);
    }
  };

  const handleSavePaymentConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsSuccess('');
    setSettingsError('');

    try {
      const res = await fetch('/api/admin/payment-config', {
        method: 'PUT',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify(paymentConfig)
      });

      if (res.status === 401) {
        clearAdminToken();
        setIsAuthenticated(false);
        return;
      }
      if (res.ok) {
        setSettingsSuccess('Payment account details and pricing successfully updated! All users will see these updated details immediately.');
        setTimeout(() => setSettingsSuccess(''), 4000);
      } else {
        const err = await res.json();
        setSettingsError(err.error || 'Failed to update payment settings');
      }
    } catch (err: any) {
      setSettingsError(err.message || 'Server error occurred while saving.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError('');
    if (!signupEmail.trim() || !signupPin.trim() || signupPin.trim().length < 4) {
      setPinError('Please enter a valid email and a PIN of at least 4 characters.');
      return;
    }
    setLoginLoading(true);
    try {
      const res = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: signupEmail.trim().toLowerCase(),
          passcode: signupPin.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success && data.token) {
        localStorage.setItem('goinfoev_admin_email', signupEmail.trim().toLowerCase());
        setAdminEmail(signupEmail.trim().toLowerCase());
        setAdminToken(data.token);
        setHasCustomPasscode(true);
        setIsAuthenticated(true);
        setSignupEmail('');
        setSignupPin('');
      } else {
        setPinError(
          data.error ||
            'Admin passcode is already configured on the server. Please use Sign In with your Admin Passcode.'
        );
      }
    } catch {
      setPinError('Network error while initializing admin passcode.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setPinError('');
    try {
      const cleanPin = adminPin.trim();
      if (!cleanPin) {
        setPinError('Please enter your admin passcode.');
        setLoginLoading(false);
        return;
      }

      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: cleanPin }),
        credentials: 'include',
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success && data.token) {
        setAdminToken(data.token);
        setIsAuthenticated(true);
        setAdminPin('');
      } else {
        setPinError(data.error || 'Invalid admin passcode.');
      }
    } catch {
      setPinError('Network or server error during login.');
    } finally {
      setLoginLoading(false);
    }
  };

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const fetchRecoveryStatus = async () => {
    try {
      const res = await fetch('/api/admin/recovery-status');
      if (res.ok) {
        const data = await res.json();
        if (data.maskedEmail) setRecoveryMaskedEmail(data.maskedEmail);
        setSmtpConfigured(Boolean(data.smtpConfigured));
      }
    } catch {
      // ignore
    }
  };

  const openForgotPasscode = () => {
    setAuthView('forgot');
    setRecoveryError('');
    setRecoveryNotice('');
    setSmtpMissingHelp(false);
    fetchRecoveryStatus();
  };

  const handleRequestRecoveryOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setRecoveryLoading(true);
    setRecoveryError('');
    setRecoveryNotice('');
    setSmtpMissingHelp(false);

    try {
      const res = await fetch('/api/admin/forgot-passcode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: recoveryEmailInput.trim() }),
      });
      const rawText = await res.text();
      let data: any = {};
      let isJson = false;
      try {
        data = rawText ? JSON.parse(rawText) : {};
        isJson = true;
      } catch {
        isJson = false;
      }

      if (res.ok && data.success) {
        if (data.maskedEmail) setRecoveryMaskedEmail(data.maskedEmail);
        setRecoveryNotice(data.message || `6-digit recovery code sent to ${recoveryMaskedEmail}.`);
        setResendCooldown(45);
        setAuthView('reset');
      } else if (data.code === 'SMTP_NOT_CONFIGURED') {
        setSmtpConfigured(false);
        setSmtpMissingHelp(true);
        setRecoveryError(data.error || 'Gmail SMTP is not configured on the server yet.');
      } else {
        if (typeof data.retryAfterSeconds === 'number') {
          setResendCooldown(data.retryAfterSeconds);
        }
        setRecoveryError(
          data.error ||
            (!isJson
              ? `Server temporarily returned non-JSON response (HTTP ${res.status}). Please refresh the page and try again.`
              : `Could not send recovery code (HTTP ${res.status}).`)
        );
      }
    } catch {
      setRecoveryError('Network error while requesting recovery code. Please check your connection and try again.');
    } finally {
      setRecoveryLoading(false);
    }
  };

  const handleResetPasscodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRecoveryError('');
    if (newPasscodeInput.trim().length < 4) {
      setRecoveryError('New passcode must be at least 4 characters long.');
      return;
    }
    if (newPasscodeInput.trim() !== confirmPasscodeInput.trim()) {
      setRecoveryError('New passcode and confirm passcode do not match.');
      return;
    }

    setRecoveryLoading(true);
    try {
      const res = await fetch('/api/admin/reset-passcode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          code: recoveryOtp.trim(),
          newPasscode: newPasscodeInput.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success && data.token) {
        await saveLocalAdminPasscode(newPasscodeInput.trim());
        setAdminToken(data.token);
        setHasCustomPasscode(true);
        setIsAuthenticated(true);
        setAuthView('login');
        setRecoveryOtp('');
        setNewPasscodeInput('');
        setConfirmPasscodeInput('');
        setRecoveryEmailInput('');
        setRecoveryNotice('');
      } else {
        setRecoveryError(data.error || 'Invalid or expired recovery code.');
      }
    } catch {
      setRecoveryError('Server error while resetting passcode.');
    } finally {
      setRecoveryLoading(false);
    }
  };

  const openSecurityModal = async (initialNotice?: string) => {
    setSecurityModalOpen(true);
    setSecError(initialNotice || '');
    setSecSuccess('');
    setSecCurrentPasscode('');
    setSecNewPasscode('');
    setSecConfirmPasscode('');
    setSecRecoveryEmail(getLocalRecoveryEmail());
    try {
      const res = await fetch('/api/admin/security-settings', {
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.ok && isJson) {
        const data = await res.json();
        setSecRecoveryEmail(data.recoveryEmail || getLocalRecoveryEmail());
        setSecSmtpConfigured(Boolean(data.smtpConfigured));
        setHasCustomPasscode(Boolean(data.hasCustomPasscode) || hasLocalAdminPasscode());
      } else {
        setHasCustomPasscode(hasLocalAdminPasscode());
      }
    } catch {
      setHasCustomPasscode(hasLocalAdminPasscode());
    }
  };

  const handleUpdateSecuritySettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecError('');
    setSecSuccess('');

    if (hasCustomPasscode && !secCurrentPasscode.trim()) {
      setSecError('Please enter your current Admin Passcode to save changes.');
      return;
    }
    if (!hasCustomPasscode && !secNewPasscode.trim()) {
      setSecError('Please enter a new Admin Password (at least 4 characters).');
      return;
    }
    if (secNewPasscode.trim()) {
      if (secNewPasscode.trim().length < 4) {
        setSecError('Admin Passcode must be at least 4 characters long.');
        return;
      }
      if (secNewPasscode.trim() !== secConfirmPasscode.trim()) {
        setSecError('New passcode and confirm passcode do not match.');
        return;
      }
    }

    setSecLoading(true);
    try {
      const res = await fetch('/api/admin/change-passcode', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({
          currentPasscode: secCurrentPasscode.trim() || undefined,
          newPasscode: secNewPasscode.trim() || undefined,
          recoveryEmail: secRecoveryEmail.trim() || undefined,
        }),
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.status === 401 && isJson) {
        const errData = await res.json().catch(() => ({}));
        const localValid = await verifyLocalAdminPasscode(secCurrentPasscode.trim());
        if (!localValid) {
          setSecError(errData.error || 'Current Admin Passcode is incorrect.');
          setSecLoading(false);
          return;
        }
      }

      if (secNewPasscode.trim()) {
        await saveLocalAdminPasscode(secNewPasscode.trim());
        setHasCustomPasscode(true);
      }
      if (secRecoveryEmail.trim()) {
        saveLocalRecoveryEmail(secRecoveryEmail.trim());
      }

      const data = isJson ? await res.json().catch(() => ({})) : {};
      setSecSuccess(
        data.message ||
          'Admin Passcode saved! Next time you lock or sign in, this passcode will be required.'
      );
      setSecCurrentPasscode('');
      setSecNewPasscode('');
      setSecConfirmPasscode('');
    } catch {
      if (hasCustomPasscode) {
        const localValid = await verifyLocalAdminPasscode(secCurrentPasscode.trim());
        if (!localValid) {
          setSecError('Current Admin Passcode is incorrect.');
          setSecLoading(false);
          return;
        }
      }
      if (secNewPasscode.trim()) {
        await saveLocalAdminPasscode(secNewPasscode.trim());
        setHasCustomPasscode(true);
      }
      if (secRecoveryEmail.trim()) {
        saveLocalRecoveryEmail(secRecoveryEmail.trim());
      }
      setSecSuccess('Admin Passcode saved! Next time you lock or sign in, this passcode will be required.');
      setSecCurrentPasscode('');
      setSecNewPasscode('');
      setSecConfirmPasscode('');
    } finally {
      setSecLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' });
    } catch {
      // ignore
    }
    clearAdminToken();
    setIsAuthenticated(false);
    setAuthView('login');
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Allow (Approve) Access
  const handleAllowAccess = async (id: string) => {
    setActionLoading(id);
    // Also update local DB
    const localDb = getLocalUsersDb();
    const localIdx = localDb.findIndex((u) => u.id === id);
    if (localIdx !== -1) {
      localDb[localIdx] = {
        ...localDb[localIdx],
        status: 'approved',
        plan: localDb[localIdx].plan || 'monthly',
        planName: localDb[localIdx].planName || 'Monthly Unlimited Pro',
        amount: localDb[localIdx].amount || 499,
        updatedAt: new Date().toISOString(),
      };
      saveLocalUsersDb(localDb);
    }
    try {
      const res = await fetch(`/api/admin/subscriptions/${id}/status`, {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ status: 'approved' })
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.status === 401 && isJson) {
        clearAdminToken();
        setIsAuthenticated(false);
        return;
      }
      await fetchSubscriptions();
    } catch {
      await fetchSubscriptions();
    } finally {
      setActionLoading(null);
    }
  };

  // Disallow Access
  const handleDisallowAccess = async (id: string) => {
    const reason = window.prompt('Enter reason for disallowing access (optional):', 'Payment verification failed');
    if (reason === null) return; // cancelled

    setActionLoading(id);
    const localDb = getLocalUsersDb();
    const localIdx = localDb.findIndex((u) => u.id === id);
    if (localIdx !== -1) {
      localDb[localIdx] = {
        ...localDb[localIdx],
        status: 'disallowed',
        disallowedReason: reason || 'Payment verification failed',
        updatedAt: new Date().toISOString(),
      };
      saveLocalUsersDb(localDb);
    }
    try {
      const res = await fetch(`/api/admin/subscriptions/${id}/status`, {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({ status: 'disallowed', reason })
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.status === 401 && isJson) {
        clearAdminToken();
        setIsAuthenticated(false);
        return;
      }
      await fetchSubscriptions();
    } catch {
      await fetchSubscriptions();
    } finally {
      setActionLoading(null);
    }
  };

  // Reset Free Uses back to 0 (gives 7 new uses)
  const handleResetFreeUses = async (id: string) => {
    setActionLoading(id);
    const localDb = getLocalUsersDb();
    const localIdx = localDb.findIndex((u) => u.id === id);
    if (localIdx !== -1) {
      localDb[localIdx] = {
        ...localDb[localIdx],
        freeUsesCount: 0,
        status: localDb[localIdx].status === 'disallowed' ? 'free' : localDb[localIdx].status,
        updatedAt: new Date().toISOString(),
      };
      saveLocalUsersDb(localDb);
    }
    try {
      const res = await fetch(`/api/admin/subscriptions/${id}/reset-free`, {
        method: 'POST',
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.status === 401 && isJson) {
        clearAdminToken();
        setIsAuthenticated(false);
        return;
      }
      await fetchSubscriptions();
    } catch {
      await fetchSubscriptions();
    } finally {
      setActionLoading(null);
    }
  };

  // Delete Subscription
  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this subscription record?')) return;

    setActionLoading(id);
    const localDb = getLocalUsersDb().filter((u) => u.id !== id);
    saveLocalUsersDb(localDb);
    try {
      const res = await fetch(`/api/admin/subscriptions/${id}`, {
        method: 'DELETE',
        headers: getAdminAuthHeaders(),
        credentials: 'include',
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.status === 401 && isJson) {
        clearAdminToken();
        setIsAuthenticated(false);
        return;
      }
      await fetchSubscriptions();
    } catch {
      await fetchSubscriptions();
    } finally {
      setActionLoading(null);
    }
  };

  // Add User Manually
  const handleAddUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserIdentifier.trim()) return;

    setActionLoading('new-user');
    const nowIso = new Date().toISOString();
    const localNewRecord: UserSubscription = {
      id: 'sub-' + Date.now(),
      name: newUserName.trim() || 'Direct Subscriber',
      identifier: newUserIdentifier.trim().replace(/\D/g, '') || newUserIdentifier.trim(),
      authType: 'phone',
      status: 'approved',
      plan: newUserPlan,
      planName: newUserPlan === 'annual' ? 'Annual Full Suite Pro' : 'Monthly Unlimited Pro',
      amount: newUserPlan === 'annual' ? 2499 : 499,
      paymentMethod: newUserPaymentMethod,
      trxId: newUserTrxId.trim() || 'ADMIN-GRANT',
      freeUsesCount: 0,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    const localDb = getLocalUsersDb();
    localDb.unshift(localNewRecord);
    saveLocalUsersDb(localDb);

    try {
      const res = await fetch('/api/admin/subscriptions/manual', {
        method: 'POST',
        headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
        credentials: 'include',
        body: JSON.stringify({
          name: newUserName.trim() || 'Direct Subscriber',
          identifier: newUserIdentifier.trim(),
          plan: newUserPlan,
          status: 'approved',
          paymentMethod: newUserPaymentMethod,
          trxId: newUserTrxId.trim()
        })
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (res.status === 401 && isJson) {
        clearAdminToken();
        setIsAuthenticated(false);
        return;
      }
      setAddModalOpen(false);
      setNewUserName('');
      setNewUserIdentifier('');
      setNewUserTrxId('');
      await fetchSubscriptions();
    } catch {
      setAddModalOpen(false);
      setNewUserName('');
      setNewUserIdentifier('');
      setNewUserTrxId('');
      await fetchSubscriptions();
    } finally {
      setActionLoading(null);
    }
  };

  // Filtered subscriptions
  const filteredSubscriptions = subscriptions.filter((sub) => {
    const matchesStatus = statusFilter === 'all' || sub.status === statusFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      !q ||
      sub.name.toLowerCase().includes(q) ||
      sub.identifier.toLowerCase().includes(q) ||
      (sub.trxId && sub.trxId.toLowerCase().includes(q)) ||
      (sub.notes && sub.notes.toLowerCase().includes(q));

    return matchesStatus && matchesSearch;
  });

  // ───────────────────────────────────────────────────────────
  // LOGIN SCREEN (If not authenticated)
  // ────────────────────────────────────────────────────────────
  if (checkingSession) {
    return (
      <div className="py-16 max-w-md mx-auto text-center text-sm font-semibold text-slate-500">
        Verifying secure admin session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="py-12 max-w-md mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-700 text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-600/20">
            {authView === 'login' ? (
              <Lock className="w-8 h-8" />
            ) : (
              <Mail className="w-8 h-8" />
            )}
          </div>

          <div>
            <div className="flex bg-slate-100 p-1 rounded-2xl mb-4">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
                  authMode === 'login' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className={`flex-1 py-2 text-xs font-extrabold rounded-xl transition-all cursor-pointer ${
                  authMode === 'signup' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sign Up
              </button>
            </div>

            <h2 className="text-2xl font-black text-slate-900">
              {authMode === 'login' ? 'Admin Login' : 'Admin Sign Up'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {authMode === 'login'
                ? 'Enter your admin email and PIN to sign in'
                : 'Set your admin email and PIN for secure portal access'}
            </p>
          </div>

          {authMode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Admin Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="admin@goinfoev.com"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Admin PIN / Passcode
                </label>
                <div className="relative">
                    <input
                      type={showAdminPin ? 'text' : 'password'}
                      required
                      placeholder="Enter Admin Passcode"
                      value={adminPin}
                      onChange={(e) => setAdminPin(e.target.value)}
                      className="w-full pl-4 pr-11 py-3 rounded-xl border border-slate-300 font-mono text-center tracking-widest text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  <button
                    type="button"
                    onClick={() => setShowAdminPin((v) => !v)}
                    aria-label={showAdminPin ? 'Hide passcode' : 'Show passcode'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showAdminPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {pinError && (
                <p className="text-xs text-rose-600 font-bold text-center">{pinError}</p>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-extrabold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Unlock className="w-4 h-4" />
                <span>{loginLoading ? 'Signing In...' : 'Sign In to Admin Portal'}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Admin Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="admin@goinfoev.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Set Admin PIN / Passcode (Min 4 characters)
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={signupPin}
                  onChange={(e) => setSignupPin(e.target.value)}
                  className="w-full pl-4 pr-4 py-3 rounded-xl border border-slate-300 font-mono text-center tracking-widest text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {pinError && (
                <p className="text-xs text-rose-600 font-bold text-center">{pinError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>Create Admin Account &amp; Sign In</span>
              </button>
            </form>
          )}

          {authView === 'forgot' && (
            <form onSubmit={handleRequestRecoveryOtp} className="space-y-4 text-left">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-[11px] text-blue-900 font-medium">
                Registered Recovery Gmail: <strong className="font-mono">{recoveryMaskedEmail}</strong>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Confirm Your Admin Gmail Address
                </label>
                <input
                  type="email"
                  required
                  autoFocus
                  placeholder="Enter your registered Admin Gmail"
                  value={recoveryEmailInput}
                  onChange={(e) => setRecoveryEmailInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {recoveryError && (
                <p className="text-xs text-rose-600 font-bold text-center">{recoveryError}</p>
              )}

              {(smtpMissingHelp || smtpConfigured === false) && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-left space-y-1.5 text-[11px] text-amber-950">
                  <p className="font-extrabold flex items-center gap-1.5 text-amber-900">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Gmail SMTP Setup Required for Automated Email</span>
                  </p>
                  <p className="text-amber-900/90 leading-relaxed">
                    Server par automated Gmail send karne ke liye environment Secrets mein{' '}
                    <code className="font-mono bg-amber-100 px-1 rounded">GMAIL_USER</code> aur 16-digit{' '}
                    <code className="font-mono bg-amber-100 px-1 rounded">GMAIL_APP_PASSWORD</code> add karein.
                  </p>
                  <p className="text-amber-900/90 leading-relaxed">
                    Emergency override ke liye aap Secrets mein direct{' '}
                    <code className="font-mono bg-amber-100 px-1 rounded">ADMIN_PASSCODE</code> bhi set kar sakte hain.
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={recoveryLoading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-extrabold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{recoveryLoading ? 'Sending to Gmail...' : 'Send 6-Digit Code to Gmail'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthView('login');
                  setRecoveryError('');
                  setPinError('');
                }}
                className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer flex items-center justify-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Passcode Login</span>
              </button>
            </form>
          )}

          {authView === 'reset' && (
            <form onSubmit={handleResetPasscodeSubmit} className="space-y-4 text-left">
              {recoveryNotice && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold">
                  {recoveryNotice}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  6-Digit Code from Gmail
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  maxLength={6}
                  autoFocus
                  placeholder="000000"
                  value={recoveryOtp}
                  onChange={(e) => setRecoveryOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 font-mono text-center tracking-[0.4em] text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  New Admin Passcode (min 6 characters)
                </label>
                <div className="relative">
                  <input
                    type={showNewPasscode ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    placeholder="Enter new strong passcode"
                    value={newPasscodeInput}
                    onChange={(e) => setNewPasscodeInput(e.target.value)}
                    className="w-full pl-4 pr-11 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPasscode((v) => !v)}
                    aria-label={showNewPasscode ? 'Hide passcode' : 'Show passcode'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showNewPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Confirm New Passcode
                </label>
                <input
                  type={showNewPasscode ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  placeholder="Re-enter new passcode"
                  value={confirmPasscodeInput}
                  onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {recoveryError && (
                <p className="text-xs text-rose-600 font-bold text-center">{recoveryError}</p>
              )}

              <button
                type="submit"
                disabled={recoveryLoading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-extrabold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <KeyRound className="w-4 h-4" />
                <span>{recoveryLoading ? 'Updating Passcode...' : 'Reset Passcode & Unlock'}</span>
              </button>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  disabled={resendCooldown > 0 || recoveryLoading}
                  onClick={() => handleRequestRecoveryOtp()}
                  className="text-xs font-bold text-blue-600 hover:underline disabled:text-slate-400 disabled:no-underline cursor-pointer"
                >
                  {resendCooldown > 0 ? `Resend code in ${resendCooldown}s` : 'Resend Gmail Code'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthView('login');
                    setRecoveryError('');
                  }}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Back to Login
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  const handleAdminUnauthorized = () => {
    clearAdminToken();
    setIsAuthenticated(false);
    setPinError('Your admin session expired. Please sign in again.');
  };

  const mysqlConnState: 'checking' | 'connected' | 'error' | 'setup' = mysqlLoading && !mysqlStatus
    ? 'checking'
    : mysqlStatus?.connected && mysqlStatus?.schemaReady
    ? 'connected'
    : mysqlStatus?.configured
    ? 'error'
    : 'setup';

  const sidebarItems: {
    id: AdminSidebarTab;
    label: string;
    subtitle: string;
    icon: React.ReactNode;
    badge?: number | string;
    badgeTone?: 'amber' | 'neutral' | 'emerald' | 'rose';
  }[] = [
    {
      id: 'fleet-csv',
      label: 'Fleet Data Management',
      subtitle: 'EV brands, models & CSV sync',
      icon: <FileSpreadsheet className="w-4 h-4" />,
      badge: totalCount,
      badgeTone: 'neutral',
    },
    {
      id: 'payment-system',
      label: 'Payment System',
      subtitle: 'VIP approvals, EasyPaisa & Bank',
      icon: <Wallet className="w-4 h-4" />,
      badge: stats.pendingCount > 0 ? stats.pendingCount : undefined,
      badgeTone: 'amber',
    },
    {
      id: 'blogs-panel',
      label: 'Blogs Upload Panel',
      subtitle: 'Write, bulk CSV/JSON & manage',
      icon: <FileText className="w-4 h-4" />,
      badge: liveBlogsCount > 0 ? liveBlogsCount : undefined,
      badgeTone: 'neutral',
    },
    {
      id: 'guides-panel',
      label: 'Guides Upload Panel',
      subtitle: 'Battery & maintenance guides',
      icon: <BookOpen className="w-4 h-4" />,
      badge: liveGuidesCount > 0 ? liveGuidesCount : undefined,
      badgeTone: 'neutral',
    },
    {
      id: 'mysql-sync',
      label: 'Hostinger MySQL DB',
      subtitle:
        mysqlConnState === 'connected'
          ? mysqlStatus?.targetLabel || 'Connected & tables ready'
          : mysqlConnState === 'error'
          ? 'Connection error — check DB'
          : mysqlConnState === 'checking'
          ? 'Verifying connection...'
          : 'Configure MYSQL_* vars',
      icon: <Database className="w-4 h-4" />,
      badge:
        mysqlConnState === 'connected'
          ? 'Live'
          : mysqlConnState === 'error'
          ? 'Error'
          : mysqlConnState === 'checking'
          ? '...'
          : 'Setup',
      badgeTone:
        mysqlConnState === 'connected'
          ? 'emerald'
          : mysqlConnState === 'error'
          ? 'rose'
          : 'amber',
    },
  ];

  const activeSectionMeta = {
    'fleet-csv': {
      breadcrumb: 'Fleet Data Management',
      title: 'EV Catalog & Fleet Manager',
      description: 'Manage electric two-wheeler brands, upload bulk CSV sheets, and verify live catalog data.',
    },
    'payment-system': {
      breadcrumb: 'Payment System',
      title: 'Payment System & VIP Access Control',
      description: 'Approve VIP calculator TRX requests, manage free limits, and configure JazzCash, EasyPaisa & Bank accounts.',
    },
    'blogs-panel': {
      breadcrumb: 'Blogs Upload Panel',
      title: 'Blogs Publishing & Bulk Importer',
      description: 'Compose SEO articles or bulk upload CSV/JSON posts directly to the live website Blogs hub.',
    },
    'guides-panel': {
      breadcrumb: 'Guides Upload Panel',
      title: 'EV Owner & Technical Guides Manager',
      description: 'Create, bulk import, edit, or hide Battery Master Guides and Maintenance Troubleshooting articles.',
    },
    'mysql-sync': {
      breadcrumb: 'Hostinger MySQL Database',
      title: 'Hostinger Web App & MySQL Database',
      description: 'Auto-created Hostinger MySQL tables, live row counts, and one-click Push/Pull backup.',
    },
  }[adminTab];

  // ───────────────────────────────────────────────────────────
  // AUTHENTICATED ADMIN DASHBOARD (LEFT VERTICAL SIDEBAR WORKSPACE)
  // ────────────────────────────────────────────────────────────
  return (
    <div className="space-y-5 pb-16">

      {/* Mobile Horizontal Quick Tab Bar (< lg) */}
      <div className="lg:hidden bg-white border border-slate-200 rounded-2xl p-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        {sidebarItems.map((item) => {
          const active = adminTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setAdminTab(item.id)}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shrink-0 cursor-pointer transition-colors ${
                active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold tabular-nums ${
                    item.badgeTone === 'amber'
                      ? 'bg-amber-400 text-slate-950'
                      : item.badgeTone === 'emerald'
                      ? 'bg-emerald-500 text-white'
                      : item.badgeTone === 'rose'
                      ? 'bg-rose-500 text-white'
                      : active
                      ? 'bg-slate-700 text-slate-100'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace: Left Vertical Menu + Right Content Pane */}
      <div className="flex flex-col lg:flex-row items-start gap-6">
        {/* LEFT VERTICAL NAVIGATION SIDEBAR (256px - 272px on desktop) */}
        <aside className="hidden lg:flex lg:w-64 xl:w-72 shrink-0 flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden lg:sticky lg:top-24">
          {/* Brand / Workspace Title */}
          <div className="p-4 border-b border-slate-200 bg-slate-50/70">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-black text-slate-900 truncate">goinfoEV Admin</div>
                <div className="text-[11px] font-medium text-slate-500">Operations Control</div>
              </div>
            </div>
          </div>

          {/* Vertical Menu Tabs */}
          <nav className="p-2.5 space-y-1" aria-label="Admin sections">
            {sidebarItems.map((item) => {
              const active = adminTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAdminTab(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-start justify-between gap-2.5 cursor-pointer relative ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100/90 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className={`mt-0.5 shrink-0 ${active ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold leading-snug truncate">{item.label}</div>
                      <div className={`text-[10px] truncate mt-0.5 ${active ? 'text-slate-300' : 'text-slate-400'}`}>
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  {item.badge !== undefined && (
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold tabular-nums shrink-0 mt-0.5 ${
                        item.badgeTone === 'amber'
                          ? 'bg-amber-400 text-slate-950'
                          : item.badgeTone === 'emerald'
                          ? 'bg-emerald-500 text-white'
                          : item.badgeTone === 'rose'
                          ? 'bg-rose-500 text-white'
                          : active
                          ? 'bg-slate-800 text-slate-200 border border-slate-700'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Security & Session Controls */}
          <div className="p-3 border-t border-slate-200 bg-slate-50/60 space-y-1.5">
            <button
              type="button"
              onClick={() => openSecurityModal()}
              className={`w-full px-3 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 ${
                !hasCustomPasscode
                  ? 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5 text-blue-600" />
              <span>{!hasCustomPasscode ? 'Select Admin Password' : 'Passcode & Gmail'}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-xs font-bold transition-colors cursor-pointer flex items-center gap-2"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Lock Admin Session</span>
            </button>
          </div>
        </aside>

        {/* RIGHT MAIN WORKSPACE PANE */}
        <div className="flex-1 min-w-0 w-full space-y-5">
          {/* Top Breadcrumb & Context Header */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
                <span>Admin</span>
                <span>/</span>
                <span className="text-blue-700">{activeSectionMeta.breadcrumb}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-0.5">
                {activeSectionMeta.title}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">{activeSectionMeta.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* Quick Hostinger MySQL Connection Status Indicator */}
              <div
                className={`inline-flex items-stretch rounded-xl border text-xs overflow-hidden shrink-0 ${
                  mysqlConnState === 'connected'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : mysqlConnState === 'error'
                    ? 'bg-rose-50 border-rose-200 text-rose-900'
                    : mysqlConnState === 'checking'
                    ? 'bg-slate-50 border-slate-200 text-slate-700'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
                title={
                  mysqlStatus?.error ||
                  (mysqlConnState === 'connected'
                    ? `Connected to Hostinger MySQL (${mysqlStatus?.targetLabel || 'MySQL'})${
                        mysqlStatus?.checkedAt
                          ? ` • Checked ${new Date(mysqlStatus.checkedAt).toLocaleTimeString()}`
                          : ''
                      }`
                    : 'Click to inspect Hostinger MySQL configuration')
                }
              >
                <button
                  type="button"
                  onClick={() => {
                    setAdminTab('mysql-sync');
                    fetchMysqlStatus();
                  }}
                  className="px-3 py-2 flex items-center gap-1.5 font-extrabold hover:bg-black/5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {mysqlConnState === 'checking' ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-slate-600 shrink-0" />
                  ) : mysqlConnState === 'connected' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  ) : mysqlConnState === 'error' ? (
                    <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  ) : (
                    <Database className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  )}
                  <span>
                    {mysqlConnState === 'checking'
                      ? 'Checking MySQL...'
                      : mysqlConnState === 'connected'
                      ? 'MySQL: Connected'
                      : mysqlConnState === 'error'
                      ? 'MySQL: Error'
                      : 'MySQL: Not Configured'}
                  </span>
                  {mysqlConnState === 'connected' && typeof mysqlStatus?.latencyMs === 'number' && (
                    <span className="font-mono text-[11px] font-bold tabular-nums text-emerald-700">
                      · {mysqlStatus.latencyMs}ms
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={fetchMysqlStatus}
                  disabled={mysqlLoading}
                  aria-label="Verify Hostinger MySQL connection"
                  title="Verify Hostinger MySQL connection now"
                  className="px-2.5 py-2 border-l border-current/15 hover:bg-black/5 disabled:opacity-60 transition-colors cursor-pointer flex items-center gap-1 font-bold whitespace-nowrap"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${mysqlLoading ? 'animate-spin' : ''}`} />
                  <span className="hidden xl:inline">{mysqlLoading ? 'Testing' : 'Verify'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handlePushToMysql}
                disabled={mysqlBusy !== null}
                className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-extrabold transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0"
                title="Save all live website data (models, blogs, guides, leads, users) into Hostinger MySQL"
              >
                <CloudUpload className={`w-3.5 h-3.5 ${mysqlBusy === 'push' ? 'animate-bounce' : 'text-emerald-400'}`} />
                <span>{mysqlBusy === 'push' ? 'Saving...' : 'Save to MySQL'}</span>
              </button>

              <button
                type="button"
                onClick={handlePullFromMysql}
                disabled={mysqlBusy !== null}
                className="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-800 text-xs font-extrabold transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0"
                title="Load latest saved data from Hostinger MySQL onto the live website"
              >
                <CloudDownload className={`w-3.5 h-3.5 text-blue-600 ${mysqlBusy === 'pull' ? 'animate-bounce' : ''}`} />
                <span>{mysqlBusy === 'pull' ? 'Syncing...' : 'Sync from MySQL'}</span>
              </button>

              {adminTab === 'payment-system' && (
                <>
                  <button
                    type="button"
                    onClick={() => setAddModalOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Add VIP User</span>
                  </button>
                  <button
                    type="button"
                    onClick={fetchSubscriptions}
                    disabled={loading}
                    className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer shrink-0"
                    title="Refresh subscriptions"
                  >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                  </button>
                </>
              )}

              {/* Mobile-only security & lock quick actions */}
              <button
                type="button"
                onClick={() => openSecurityModal()}
                className="lg:hidden px-3 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Passcode</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="lg:hidden px-3 py-2 rounded-xl border border-slate-200 text-rose-600 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                Lock
              </button>
            </div>
          </div>

          {(mysqlNotice || mysqlError) && (
            <div
              className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                mysqlError
                  ? 'bg-rose-50 border-rose-200 text-rose-900'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-950'
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                {mysqlError ? (
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0 space-y-1">
                  <p className="font-bold leading-snug">{mysqlError || mysqlNotice}</p>
                  {mysqlError && adminTab !== 'mysql-sync' && (
                    <button
                      type="button"
                      onClick={() => setAdminTab('mysql-sync')}
                      className="text-blue-700 font-extrabold underline cursor-pointer"
                    >
                      Open Hostinger MySQL status &amp; deployment guide
                    </button>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMysqlNotice('');
                  setMysqlError('');
                }}
                className="text-slate-500 hover:text-slate-800 font-bold self-end sm:self-center shrink-0 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* 1. FLEET DATA MANAGEMENT */}
          {adminTab === 'fleet-csv' && (
            <ErrorBoundary fallbackTitle="EV Fleet Manager Error">
              <AdminFleetManager />
            </ErrorBoundary>
          )}

          {/* 2. PAYMENT SYSTEM (SUBSCRIPTIONS + PAYMENT ACCOUNTS & PRICING) */}
          {adminTab === 'payment-system' && (
            <div className="space-y-5">
              {/* Sub-tab Switcher inside Payment System */}
              <div className="bg-white border border-slate-200 rounded-2xl p-2 inline-flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaymentSubTab('approvals')}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-colors ${
                    paymentSubTab === 'approvals'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>VIP Requests &amp; TRX Approvals ({stats.totalRequests})</span>
                  {stats.pendingCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-amber-400 text-slate-950 font-mono text-[10px] font-bold tabular-nums">
                      {stats.pendingCount}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentSubTab('accounts')}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-colors ${
                    paymentSubTab === 'accounts'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Payment Accounts &amp; Pricing</span>
                </button>
              </div>

              {paymentSubTab === 'approvals' && (
                <div className="space-y-5">
      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Total Users */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-bold uppercase">Total Users</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">{stats.totalUsers}</div>
          <div className="text-[11px] text-slate-500 mt-1">{stats.totalRequests} Requests logged</div>
        </div>

        {/* Pending Approvals */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 shadow-2xs">
          <div className="flex items-center justify-between text-amber-800 mb-1">
            <span className="text-xs font-bold uppercase">Pending Requests</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-black text-amber-900">{stats.pendingCount}</div>
          <div className="text-[11px] text-amber-700 mt-1 font-bold">Needs your approval</div>
        </div>

        {/* Active Subscribers */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 shadow-2xs">
          <div className="flex items-center justify-between text-emerald-800 mb-1">
            <span className="text-xs font-bold uppercase">Active VIP Pro</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-900">{stats.approvedCount}</div>
          <div className="text-[11px] text-emerald-700 mt-1">Unlimited access granted</div>
        </div>

        {/* Disallowed */}
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 shadow-2xs">
          <div className="flex items-center justify-between text-rose-800 mb-1">
            <span className="text-xs font-bold uppercase">Disallowed</span>
            <XCircle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-black text-rose-900">{stats.disallowedCount}</div>
          <div className="text-[11px] text-rose-700 mt-1">Access locked/revoked</div>
        </div>

        {/* Total Revenue */}
        <div className="col-span-2 sm:col-span-1 bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-bold uppercase">Total Revenue</span>
            <DollarSign className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">PKR {stats.totalRevenuePKR.toLocaleString()}</div>
          <div className="text-[11px] text-slate-500 mt-1">From approved subscriptions</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {[
            { id: 'all', label: 'All Users' },
            { id: 'pending', label: `Pending (${stats.pendingCount})` },
            { id: 'approved', label: `Approved (${stats.approvedCount})` },
            { id: 'disallowed', label: `Disallowed (${stats.disallowedCount})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search name, phone, TRX ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Subscription Requests List */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-slate-900">
            User Records & Calculator Access Requests ({filteredSubscriptions.length})
          </h3>
          <span className="text-xs text-slate-500">Live Server State</span>
        </div>

        {filteredSubscriptions.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-xs space-y-2">
            <p className="font-bold text-slate-700 text-sm">No subscription requests match the selected filter.</p>
            <p>Try switching to &quot;All Users&quot; or clearing your search keywords.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredSubscriptions.map((sub) => {
              const isApproved = sub.status === 'approved';
              const isPending = sub.status === 'pending';
              const isDisallowed = sub.status === 'disallowed';

              return (
                <div key={sub.id} className="p-4 sm:p-5 hover:bg-slate-50/70 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    {/* Left: User details */}
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-extrabold text-slate-900 text-sm sm:text-base">
                          {sub.name}
                        </span>

                        {/* Status Badge */}
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          isApproved
                            ? 'bg-emerald-100 text-emerald-800'
                            : isPending
                            ? 'bg-amber-100 text-amber-900 animate-pulse'
                            : isDisallowed
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {sub.status === 'approved' ? 'Active Pro' : sub.status}
                        </span>

                        {/* Plan */}
                        {sub.plan && (
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-bold text-xs border border-blue-200">
                            {sub.planName || sub.plan} (PKR {sub.amount})
                          </span>
                        )}
                      </div>

                      {/* Contact & Meta */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                        <span className="flex items-center gap-1 font-mono font-bold text-slate-800">
                          {sub.authType === 'phone' ? (
                            <Phone className="w-3.5 h-3.5 text-blue-600" />
                          ) : (
                            <Mail className="w-3.5 h-3.5 text-indigo-600" />
                          )}
                          <span>{sub.identifier}</span>
                        </span>

                        <span className="text-slate-300">•</span>

                        <span className="text-slate-500">
                          Total Free Used: <strong className="text-slate-800">{sub.freeUsesCount}/7</strong> (All Tools Combined)
                        </span>

                        <span className="text-slate-300">•</span>

                        <span className="text-slate-400">
                          {new Date(sub.createdAt).toLocaleDateString('en-PK', {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>

                      {/* Payment Method & TRX ID details */}
                      {sub.trxId && (
                        <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold text-[11px]">
                            <CreditCard className="w-3 h-3 text-slate-500" />
                            <span className="capitalize">{sub.paymentMethod || 'Payment'}</span>
                          </span>

                          <span className="inline-flex items-center gap-1 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-lg text-blue-900 font-mono font-bold text-xs">
                            <span>TRX: {sub.trxId}</span>
                            <button
                              onClick={() => handleCopy(sub.trxId!, `trx-${sub.id}`)}
                              className="p-0.5 hover:bg-blue-200 rounded cursor-pointer"
                              title="Copy TRX ID"
                            >
                              {copiedKey === `trx-${sub.id}` ? (
                                <Check className="w-3 h-3 text-emerald-600" />
                              ) : (
                                <Copy className="w-3 h-3 text-blue-500" />
                              )}
                            </button>
                          </span>

                          {sub.notes && (
                            <span className="text-slate-500 text-[11px] italic">
                              Note: &quot;{sub.notes}&quot;
                            </span>
                          )}
                        </div>
                      )}

                      {sub.disallowedReason && (
                        <p className="text-xs text-rose-600 font-medium">
                          Reason: {sub.disallowedReason}
                        </p>
                      )}
                    </div>

                    {/* Right: Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 lg:pt-0">
                      {/* Allow / Approve Button */}
                      {!isApproved ? (
                        <button
                          onClick={() => handleAllowAccess(sub.id)}
                          disabled={actionLoading === sub.id}
                          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Allow Access (Approve)</span>
                        </button>
                      ) : (
                        <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          <span>Access Allowed</span>
                        </span>
                      )}

                      {/* Disallow Button */}
                      {!isDisallowed && (
                        <button
                          onClick={() => handleDisallowAccess(sub.id)}
                          disabled={actionLoading === sub.id}
                          className="px-3 py-2 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 font-bold text-xs transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Disallow Access</span>
                        </button>
                      )}

                      {/* Reset Free Uses */}
                      <button
                        onClick={() => handleResetFreeUses(sub.id)}
                        disabled={actionLoading === sub.id}
                        className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                        title="Reset Free Calculator Uses back to 7"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => handleDelete(sub.id)}
                        disabled={actionLoading === sub.id}
                        className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Delete subscription"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      </div>
      )}

              {paymentSubTab === 'accounts' && (
                <div className="space-y-5">
          {/* Status Alert Banners */}
          {settingsSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="text-xs font-bold">{settingsSuccess}</div>
            </div>
          )}

          {settingsError && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
              <div className="text-xs font-bold">{settingsError}</div>
            </div>
          )}

          <form onSubmit={handleSavePaymentConfig} className="space-y-6">
            {/* Header info banner */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-slate-900">
                  Payment Account &amp; Pricing Configuration
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Update your official EasyPaisa, JazzCash, and Bank account numbers. These details are shown to users during payment checkout.
                </p>
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
              >
                <Save className="w-4 h-4" />
                <span>{savingSettings ? 'Saving Changes...' : 'Save All Changes'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 1. JAZZCASH CONFIGURATION */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-red-600 text-white font-black text-xs flex items-center justify-center shadow-xs">
                      JC
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900">JazzCash Account Details</h3>
                      <p className="text-[11px] text-slate-400">Mobile Account &amp; Till Payments</p>
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={paymentConfig.jazzcash.enabled}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        jazzcash: { ...paymentConfig.jazzcash, enabled: e.target.checked }
                      })}
                      className="w-4 h-4 rounded text-red-600 focus:ring-red-500"
                    />
                    <span>Active</span>
                  </label>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      JazzCash Account Number / Mobile No. *
                    </label>
                    <input
                      type="text"
                      required
                      value={paymentConfig.jazzcash.number}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        jazzcash: { ...paymentConfig.jazzcash, number: e.target.value }
                      })}
                      placeholder="e.g. 0300-1234567"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-red-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Account Title (Owner Name) *
                    </label>
                    <input
                      type="text"
                      required
                      value={paymentConfig.jazzcash.title}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        jazzcash: { ...paymentConfig.jazzcash, title: e.target.value }
                      })}
                      placeholder="e.g. Hamdan Mirza / goinfoEV"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-red-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Checkout Instructions for Customer
                    </label>
                    <textarea
                      rows={2}
                      value={paymentConfig.jazzcash.instructions}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        jazzcash: { ...paymentConfig.jazzcash, instructions: e.target.value }
                      })}
                      placeholder="Payment guidelines..."
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-red-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 2. EASYPAISA CONFIGURATION */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black text-xs flex items-center justify-center shadow-xs">
                      EP
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900">EasyPaisa Account Details</h3>
                      <p className="text-[11px] text-slate-400">Telenor Microfinance Account</p>
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={paymentConfig.easypaisa.enabled}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        easypaisa: { ...paymentConfig.easypaisa, enabled: e.target.checked }
                      })}
                      className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <span>Active</span>
                  </label>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      EasyPaisa Mobile Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={paymentConfig.easypaisa.number}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        easypaisa: { ...paymentConfig.easypaisa, number: e.target.value }
                      })}
                      placeholder="e.g. 0300-1234567"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Account Title (Owner Name) *
                    </label>
                    <input
                      type="text"
                      required
                      value={paymentConfig.easypaisa.title}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        easypaisa: { ...paymentConfig.easypaisa, title: e.target.value }
                      })}
                      placeholder="e.g. Hamdan Mirza"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Checkout Instructions for Customer
                    </label>
                    <textarea
                      rows={2}
                      value={paymentConfig.easypaisa.instructions}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        easypaisa: { ...paymentConfig.easypaisa, instructions: e.target.value }
                      })}
                      placeholder="Payment guidelines..."
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 3. BANK & RAAST CONFIGURATION */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shadow-xs">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900">Direct Bank &amp; Raast Transfer</h3>
                      <p className="text-[11px] text-slate-400">Commercial Bank / IBAN details</p>
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={paymentConfig.bank.enabled}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        bank: { ...paymentConfig.bank, enabled: e.target.checked }
                      })}
                      className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>Active</span>
                  </label>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Bank Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={paymentConfig.bank.bankName}
                        onChange={(e) => setPaymentConfig({
                          ...paymentConfig,
                          bank: { ...paymentConfig.bank, bankName: e.target.value }
                        })}
                        placeholder="e.g. Meezan Bank / HBL / Faysal"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Account Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={paymentConfig.bank.title}
                        onChange={(e) => setPaymentConfig({
                          ...paymentConfig,
                          bank: { ...paymentConfig.bank, title: e.target.value }
                        })}
                        placeholder="e.g. goinfoEV Pakistan"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Account Number / Raast ID *
                    </label>
                    <input
                      type="text"
                      required
                      value={paymentConfig.bank.accountNumber}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        bank: { ...paymentConfig.bank, accountNumber: e.target.value }
                      })}
                      placeholder="0102-0109283741"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      IBAN Number
                    </label>
                    <input
                      type="text"
                      value={paymentConfig.bank.iban}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        bank: { ...paymentConfig.bank, iban: e.target.value }
                      })}
                      placeholder="PK64MEZN0000123456789012"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none uppercase"
                    />
                  </div>
                </div>
              </div>

              {/* 4. PRICING & FREE LIMIT SETTINGS */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-amber-500 text-white font-black text-xs flex items-center justify-center shadow-xs">
                      <DollarSign className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900">Subscription Pricing &amp; Free Usage</h3>
                      <p className="text-[11px] text-slate-400">Rules applied to new visitors</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Monthly Fee (PKR) *
                      </label>
                      <input
                        type="number"
                        required
                        min={100}
                        value={paymentConfig.pricing.monthlyPKR}
                        onChange={(e) => setPaymentConfig({
                          ...paymentConfig,
                          pricing: { ...paymentConfig.pricing, monthlyPKR: Number(e.target.value) }
                        })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Annual Fee (PKR) *
                      </label>
                      <input
                        type="number"
                        required
                        min={500}
                        value={paymentConfig.pricing.annualPKR}
                        onChange={(e) => setPaymentConfig({
                          ...paymentConfig,
                          pricing: { ...paymentConfig.pricing, annualPKR: Number(e.target.value) }
                        })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Free Calculator Uses Allowed Per Visitor (Total Across All Tools Combined) *
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={50}
                      value={paymentConfig.pricing.maxFreeUses}
                      onChange={(e) => setPaymentConfig({
                        ...paymentConfig,
                        pricing: { ...paymentConfig.pricing, maxFreeUses: Number(e.target.value) }
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-xs"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      Default is 7 total uses across all tools combined (not per tool). When this threshold is exhausted, all calculators lock until VIP subscription.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Support Contact Phone
                      </label>
                      <input
                        type="text"
                        value={paymentConfig.supportPhone}
                        onChange={(e) => setPaymentConfig({
                          ...paymentConfig,
                          supportPhone: e.target.value
                        })}
                        placeholder="0300-7394000"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Support WhatsApp Number
                      </label>
                      <input
                        type="text"
                        value={paymentConfig.supportWhatsApp}
                        onChange={(e) => setPaymentConfig({
                          ...paymentConfig,
                          supportWhatsApp: e.target.value
                        })}
                        placeholder="0300-7394000"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Save Action Bar */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
              <span className="text-xs text-slate-500">
                All changes persist to server configuration and take effect across the entire website instantly.
              </span>
              <button
                type="submit"
                disabled={savingSettings}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{savingSettings ? 'Saving...' : 'Save Payment Settings'}</span>
              </button>
            </div>
          </form>
                </div>
              )}
            </div>
          )}

          {/* 4. BLOGS UPLOAD PANEL */}
          {adminTab === 'blogs-panel' && (
            <ErrorBoundary fallbackTitle="Blogs Panel Error">
              <AdminBlogsPanel
                onTotalCountChange={setLiveBlogsCount}
                onAuthExpired={handleAdminUnauthorized}
              />
            </ErrorBoundary>
          )}

          {/* 5. GUIDES UPLOAD PANEL */}
          {adminTab === 'guides-panel' && (
            <ErrorBoundary fallbackTitle="Guides Panel Error">
              <AdminGuidesPanel
                onTotalCountChange={setLiveGuidesCount}
                onAuthExpired={handleAdminUnauthorized}
              />
            </ErrorBoundary>
          )}

          {/* 6. HOSTINGER MYSQL PANEL */}
          {adminTab === 'mysql-sync' && (
            <div className="space-y-6">
              {/* HOSTINGER BUSINESS MYSQL DATABASE CARD */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">

                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        mysqlStatus?.connected && mysqlStatus?.schemaReady
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      <Server className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-black text-slate-900">
                          {mysqlStatus?.connected && mysqlStatus?.schemaReady
                            ? 'Hostinger MySQL Connected & Auto-Tables Ready'
                            : mysqlStatus?.configured
                            ? 'Hostinger MySQL Attention Needed'
                            : 'Hostinger MySQL Environment Variables Needed'}
                        </h2>
                        {mysqlStatus?.targetLabel && (
                          <span className="text-xs font-mono text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">
                            {mysqlStatus.targetLabel}
                          </span>
                        )}
                        {mysqlStatus?.connected && typeof mysqlStatus?.latencyMs === 'number' && (
                          <span className="text-xs font-mono font-bold tabular-nums text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                            {mysqlStatus.latencyMs} ms ping
                          </span>
                        )}
                        {mysqlStatus?.checkedAt && (
                          <span className="text-[11px] font-mono tabular-nums text-slate-500">
                            Checked {new Date(mysqlStatus.checkedAt).toLocaleTimeString()}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {mysqlStatus?.connected && mysqlStatus?.schemaReady
                          ? 'All 6 tables (EV catalog, blogs, guides, WhatsApp leads, VIP users, and payment settings) save automatically inside your Hostinger MySQL database.'
                          : mysqlStatus?.error ||
                            'Set MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE in Hostinger hPanel. All tables are created automatically on server startup.'}
                      </p>
                      {mysqlStatus?.lastSync && (
                        <p className="text-xs text-slate-500 font-mono tabular-nums pt-0.5">
                          Last {mysqlStatus.lastSync.direction} sync:{' '}
                          {new Date(mysqlStatus.lastSync.at).toLocaleString()} — {mysqlStatus.lastSync.summary}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handlePushToMysql}
                      disabled={mysqlBusy !== null}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-extrabold transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <CloudUpload className="w-4 h-4 text-emerald-400" />
                      <span>{mysqlBusy === 'push' ? 'Saving to MySQL...' : 'Push All Data to MySQL'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handlePullFromMysql}
                      disabled={mysqlBusy !== null}
                      className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-extrabold transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <CloudDownload className="w-4 h-4" />
                      <span>{mysqlBusy === 'pull' ? 'Loading from MySQL...' : 'Pull Data from MySQL'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={fetchMysqlStatus}
                      disabled={mysqlLoading}
                      className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer shrink-0"
                      title="Refresh Hostinger MySQL status & table counts"
                    >
                      <RefreshCw className={`w-4 h-4 ${mysqlLoading ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Live Website vs Hostinger MySQL Comparison & Export Table */}
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        Hostinger MySQL Live Table Counts &amp; Data Export
                      </h3>
                      <span className="text-[11px] text-slate-500">
                        Download individual tables or a complete backup as JSON or MySQL SQL dump
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleExportDatabase('json')}
                        disabled={exportingKey !== null}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-800 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Download className="w-3.5 h-3.5 text-blue-600" />
                        <span>{exportingKey === 'all:json' ? 'Exporting JSON...' : 'Export All JSON'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleExportDatabase('sql')}
                        disabled={exportingKey !== null}
                        className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{exportingKey === 'all:sql' ? 'Exporting SQL...' : 'Export All SQL Dump'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                        <tr>
                          <th className="px-4 py-2.5 font-extrabold">Dataset</th>
                          <th className="px-4 py-2.5 font-extrabold">MySQL Table</th>
                          <th className="px-4 py-2.5 font-extrabold text-right">Website Live</th>
                          <th className="px-4 py-2.5 font-extrabold text-right">Hostinger MySQL</th>
                          <th className="px-4 py-2.5 font-extrabold text-right">Export Table</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {[
                          {
                            label: 'EV Catalog Models',
                            table: 'ev_models',
                            local: mysqlStatus?.localCounts?.evModels ?? totalCount,
                            remote: mysqlStatus?.remoteCounts?.evModels,
                          },
                          {
                            label: 'Custom & Edited Blogs',
                            table: 'custom_blogs',
                            local: mysqlStatus?.localCounts?.customBlogs ?? 0,
                            remote: mysqlStatus?.remoteCounts?.customBlogs,
                          },
                          {
                            label: 'Technical Guides',
                            table: 'custom_guides',
                            local: mysqlStatus?.localCounts?.customGuides ?? 0,
                            remote: mysqlStatus?.remoteCounts?.customGuides,
                          },
                          {
                            label: 'WhatsApp Leads & Inquiries',
                            table: 'contact_inquiries',
                            local: mysqlStatus?.localCounts?.inquiries ?? 0,
                            remote: mysqlStatus?.remoteCounts?.inquiries,
                          },
                          {
                            label: 'Registered Users & VIP Plans',
                            table: 'subscriptions',
                            local: mysqlStatus?.localCounts?.subscriptions ?? subscriptions.length,
                            remote: mysqlStatus?.remoteCounts?.subscriptions,
                          },
                          {
                            label: 'Payment, Security & Delete State',
                            table: 'app_settings',
                            local: 1,
                            remote: mysqlStatus?.schemaReady ? 1 : undefined,
                          },
                        ].map((row) => (
                          <tr key={row.table} className="hover:bg-slate-50/70">
                            <td className="px-4 py-3 font-bold text-slate-900">{row.label}</td>
                            <td className="px-4 py-3 font-mono text-slate-600">{row.table}</td>
                            <td className="px-4 py-3 text-right font-mono font-bold tabular-nums text-slate-900">
                              {row.local}
                            </td>
                            <td className="px-4 py-3 text-right font-mono font-bold tabular-nums text-slate-700">
                              {mysqlStatus?.schemaReady && row.remote !== undefined ? row.remote : '—'}
                            </td>
                            <td className="px-4 py-2.5 text-right">
                              <div className="inline-flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleExportDatabase('json', row.table)}
                                  disabled={exportingKey !== null}
                                  title={`Download ${row.table} as JSON`}
                                  className="px-2 py-1 rounded-md border border-slate-200 hover:bg-slate-100 disabled:opacity-50 text-slate-700 font-mono text-[11px] font-bold cursor-pointer whitespace-nowrap"
                                >
                                  {exportingKey === `${row.table}:json` ? '...' : 'JSON'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleExportDatabase('sql', row.table)}
                                  disabled={exportingKey !== null}
                                  title={`Download ${row.table} as SQL dump`}
                                  className="px-2 py-1 rounded-md border border-slate-200 hover:bg-slate-900 hover:text-white hover:border-slate-900 disabled:opacity-50 text-slate-700 font-mono text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                                >
                                  {exportingKey === `${row.table}:sql` ? '...' : 'SQL'}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Hostinger Business Node.js Web App Setup Reference */}
                <div className="pt-2 space-y-4 border-t border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-black text-slate-900">
                        Hostinger Business Web App Deployment Settings
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Configure these commands and environment variables in Hostinger hPanel &rarr; Node.js Web App. Tables auto-create on startup.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {mysqlStatus?.schemaSql && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleCopy(mysqlStatus.schemaSql, 'mysql-sql')}
                            className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                          >
                            {copiedKey === 'mysql-sql' ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>{copiedKey === 'mysql-sql' ? 'Copied SQL' : 'Copy MySQL SQL'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleDownloadMysqlSchema}
                            className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download MySQL Schema</span>
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => setShowMysqlSchema((v) => !v)}
                        className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {showMysqlSchema ? 'Hide SQL' : 'View SQL'}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                      <div className="font-extrabold text-slate-900">1. Web App Build &amp; Start</div>
                      <p className="text-slate-600 leading-relaxed">
                        Node.js: <code className="font-mono">20+</code><br />
                        Build: <code className="font-mono">npm install &amp;&amp; npm run build</code><br />
                        Start: <code className="font-mono">npm start</code>
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                      <div className="font-extrabold text-slate-900">2. MySQL Env Variables</div>
                      <p className="text-slate-600 leading-relaxed">
                        Create MySQL DB in hPanel and set{' '}
                        <code className="font-mono">MYSQL_HOST</code>,{' '}
                        <code className="font-mono">MYSQL_USER</code>,{' '}
                        <code className="font-mono">MYSQL_PASSWORD</code>, and{' '}
                        <code className="font-mono">MYSQL_DATABASE</code>.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                      <div className="font-extrabold text-slate-900">3. Security &amp; Sessions</div>
                      <p className="text-slate-600 leading-relaxed">
                        Add <code className="font-mono">ADMIN_PASSCODE</code>, <code className="font-mono">SESSION_SECRET</code> &amp; <code className="font-mono">APP_URL</code> so admin login &amp; SEO canonicals persist cleanly.
                      </p>
                    </div>
                  </div>

                  {showMysqlSchema && mysqlStatus?.schemaSql && (
                    <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 text-[11px] font-mono overflow-x-auto max-h-80 leading-relaxed border border-slate-800">
                      {mysqlStatus.schemaSql}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ───────────────────────────────────────────────────────────
          MANUAL ADD USER MODAL
      ──────────────────────────────────────────────────────────── */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-base text-slate-900">Add Subscriber Manually</h3>
              <button
                onClick={() => setAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddUserSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Customer Phone Number or Email *
                </label>
                <input
                  type="text"
                  required
                  placeholder="0300-1234567 or user@gmail.com"
                  value={newUserIdentifier}
                  onChange={(e) => setNewUserIdentifier(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Asim Raza"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Plan</label>
                  <select
                    value={newUserPlan}
                    onChange={(e) => setNewUserPlan(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="monthly">Monthly (PKR 499)</option>
                    <option value="annual">Annual (PKR 2,499)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Payment Method</label>
                  <select
                    value={newUserPaymentMethod}
                    onChange={(e) => setNewUserPaymentMethod(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="easypaisa">EasyPaisa</option>
                    <option value="jazzcash">JazzCash</option>
                    <option value="bank">Bank Transfer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  TRX ID / Reference
                </label>
                <input
                  type="text"
                  placeholder="e.g. EP-1092834 or Manual Approval"
                  value={newUserTrxId}
                  onChange={(e) => setNewUserTrxId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading === 'new-user'}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold shadow-xs"
                >
                  Save & Grant Access
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────
          ADMIN SECURITY: CHANGE PASSCODE & GMAIL RECOVERY MODAL
      ──────────────────────────────────────────────────────────── */}
      {securityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                  <KeyRound className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">Admin Security &amp; Recovery</h3>
                  <p className="text-[11px] text-slate-500">Update passcode &amp; Gmail recovery address</p>
                </div>
              </div>
              <button
                onClick={() => setSecurityModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer font-bold px-2 py-1"
              >
                ✕
              </button>
            </div>

            <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
              secSmtpConfigured
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}>
              {secSmtpConfigured ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Gmail OTP Active:</strong> Forgot-passcode emails can be sent automatically to your recovery Gmail.</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Gmail SMTP Not Configured:</strong> Add <code className="font-mono bg-amber-100 px-1 rounded">GMAIL_USER</code> &amp; <code className="font-mono bg-amber-100 px-1 rounded">GMAIL_APP_PASSWORD</code> in environment Secrets to enable forgot-passcode emails.
                  </span>
                </>
              )}
            </div>

            <form onSubmit={handleUpdateSecuritySettings} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Recovery Gmail Address *
                </label>
                <input
                  type="email"
                  required
                  value={secRecoveryEmail}
                  onChange={(e) => setSecRecoveryEmail(e.target.value)}
                  placeholder="Hamdan7394@gmail.com"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {hasCustomPasscode && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block font-bold text-slate-700">
                      Current Admin Passcode *
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowSecPasscodes((v) => !v)}
                      className="text-[11px] font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      {showSecPasscodes ? 'Hide' : 'Show'} Passcodes
                    </button>
                  </div>
                  <input
                    type={showSecPasscodes ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={secCurrentPasscode}
                    onChange={(e) => setSecCurrentPasscode(e.target.value)}
                    placeholder="Enter current passcode"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block font-bold text-slate-700">
                    {hasCustomPasscode
                      ? 'New Admin Passcode (optional, min 4 chars)'
                      : 'Select Your Admin Passcode (min 4 chars) *'}
                  </label>
                  {!hasCustomPasscode && (
                    <button
                      type="button"
                      onClick={() => setShowSecPasscodes((v) => !v)}
                      className="text-[11px] font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      {showSecPasscodes ? 'Hide' : 'Show'} Passcode
                    </button>
                  )}
                </div>
                <input
                  type={showSecPasscodes ? 'text' : 'password'}
                  required={!hasCustomPasscode}
                  minLength={4}
                  autoComplete="new-password"
                  value={secNewPasscode}
                  onChange={(e) => setSecNewPasscode(e.target.value)}
                  placeholder={hasCustomPasscode ? 'Leave blank to keep current passcode' : 'Enter strong passcode'}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {(secNewPasscode.length > 0 || !hasCustomPasscode) && (
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Confirm Admin Passcode *
                  </label>
                  <input
                    type={showSecPasscodes ? 'text' : 'password'}
                    required
                    minLength={4}
                    autoComplete="new-password"
                    value={secConfirmPasscode}
                    onChange={(e) => setSecConfirmPasscode(e.target.value)}
                    placeholder="Re-enter passcode"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              )}

              {secError && (
                <p className="text-xs text-rose-600 font-bold">{secError}</p>
              )}
              {secSuccess && (
                <p className="text-xs text-emerald-700 font-bold">{secSuccess}</p>
              )}

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setSecurityModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={secLoading}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-extrabold shadow-xs cursor-pointer"
                >
                  {secLoading
                    ? 'Saving...'
                    : hasCustomPasscode
                    ? 'Save Security Settings'
                    : 'Set Admin Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
