import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  type Timestamp,
} from 'firebase/firestore';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import type { AnalyticsEventType, DeviceType } from '../utils/analytics';

interface AnalyticsRecord {
  id: string;
  eventType: AnalyticsEventType;
  visitorId: string;
  targetLabel: string;
  targetUrl: string;
  section: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  deviceType: DeviceType;
  pagePath: string;
  createdAtMs: number;
}

type DateRangeFilter = 'today' | '7d' | '30d' | 'all';
type EventFilter = 'all' | AnalyticsEventType;

const EVENT_TYPE_LABELS: Record<AnalyticsEventType, string> = {
  page_visit: 'Seitenbesuch',
  affiliate_click: 'Affiliate-Klick (Solarhandel24)',
  inquiry_click: 'Anfrage-Klick (Fachbetrieb)',
  external_tool_click: 'Externes Tool (PVGIS)',
};

const EVENT_BADGE_STYLES: Record<AnalyticsEventType, string> = {
  page_visit: 'text-slate-700 bg-slate-100 border-slate-200',
  affiliate_click: 'text-amber-900 bg-amber-50 border-amber-300',
  inquiry_click: 'text-emerald-900 bg-emerald-50 border-emerald-300',
  external_tool_click: 'text-sky-900 bg-sky-50 border-sky-200',
};

function formatDateTime(ms: number): string {
  if (!ms) return '–';
  return new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ms));
}

function formatDayKey(ms: number): string {
  return new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
  }).format(new Date(ms));
}

function isEmbeddedInIframe(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function getAdminStandaloneUrl(): string {
  if (typeof window === 'undefined') return '?admin=1';
  const url = new URL(window.location.href);
  url.searchParams.set('admin', '1');
  url.hash = '';
  return url.toString();
}

function isPermissionDeniedError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const code = 'code' in error ? String((error as { code?: unknown }).code || '') : '';
  const msg = 'message' in error ? String((error as { message?: unknown }).message || '') : '';
  return (
    code.includes('permission-denied') ||
    msg.toLowerCase().includes('missing or insufficient permissions')
  );
}

function mapAuthErrorMessage(err: unknown): { message: string; offerRedirect: boolean } {
  const code =
    err && typeof err === 'object' && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';
  const rawMsg = err instanceof Error ? err.message : '';
  const hostname = typeof window !== 'undefined' ? window.location.hostname : '';

  if (code === 'auth/unauthorized-domain' || rawMsg.includes('unauthorized-domain')) {
    return {
      message: `Diese Domain (${hostname}) ist in Firebase Authentication noch nicht freigegeben. Bitte fügen Sie "${hostname}" in der Firebase Console unter Authentication → Einstellungen → Autorisierte Domains hinzu.`,
      offerRedirect: false,
    };
  }
  if (
    code === 'auth/popup-blocked' ||
    code === 'auth/operation-not-supported-in-this-environment' ||
    code === 'auth/web-storage-unsupported'
  ) {
    return {
      message:
        'Das Anmeldefenster wurde vom Browser oder der eingebetteten Ansicht blockiert. Bitte öffnen Sie den Admin-Bereich in einem neuen Browser-Tab oder nutzen Sie die Anmeldung per Weiterleitung.',
      offerRedirect: true,
    };
  }
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return {
      message:
        'Die Google-Anmeldung wurde abgebrochen oder das Popup konnte nicht kommunizieren. Falls das Problem in dieser Ansicht auftritt, öffnen Sie den Admin-Bereich bitte in einem neuen Browser-Tab.',
      offerRedirect: true,
    };
  }
  if (code === 'auth/operation-not-allowed') {
    return {
      message:
        'Der Google-Anmeldeanbieter ist in Firebase Authentication noch nicht aktiviert.',
      offerRedirect: false,
    };
  }
  if (code === 'auth/network-request-failed') {
    return {
      message:
        'Netzwerkfehler bei der Anmeldung. Bitte prüfen Sie Ihre Internetverbindung oder deaktivieren Sie ggf. strenge Tracker-Blocker.',
      offerRedirect: false,
    };
  }
  if (code === 'auth/too-many-requests') {
    return {
      message: 'Zu viele Anmeldeversuche. Bitte warten Sie einen Moment und versuchen Sie es erneut.',
      offerRedirect: false,
    };
  }

  return {
    message: rawMsg || 'Anmeldung fehlgeschlagen. Bitte versuchen Sie es erneut.',
    offerRedirect: true,
  };
}

export function AdminDashboard({ onBackToSite }: { onBackToSite: () => void }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState<boolean | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [showFallbackOptions, setShowFallbackOptions] = useState(false);

  const [events, setEvents] = useState<AnalyticsRecord[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [dateRange, setDateRange] = useState<DateRangeFilter>('30d');
  const [eventFilter, setEventFilter] = useState<EventFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const inIframe = useMemo(() => isEmbeddedInIframe(), []);
  const adminStandaloneUrl = useMemo(() => getAdminStandaloneUrl(), []);

  useEffect(() => {
    void getRedirectResult(auth).catch((err) => {
      const mapped = mapAuthErrorMessage(err);
      setAuthError(mapped.message);
      setShowFallbackOptions(mapped.offerRedirect);
    });

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthError(null);
      if (!currentUser) {
        setIsAuthorizedAdmin(false);
        setEvents([]);
      } else {
        setIsAuthorizedAdmin(null);
      }
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  const fetchAnalytics = useCallback(async () => {
    if (!authReady || !user) return;
    setLoadingEvents(true);
    setLoadError(null);
    const path = 'analyticsEvents';
    try {
      const q = query(
        collection(db, path),
        orderBy('createdAt', 'desc'),
        limit(500)
      );
      const snapshot = await getDocs(q);
      const mapped: AnalyticsRecord[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const ts = data.createdAt as Timestamp | undefined;
        return {
          id: docSnap.id,
          eventType: (data.eventType as AnalyticsEventType) || 'page_visit',
          visitorId: String(data.visitorId || ''),
          targetLabel: String(data.targetLabel || ''),
          targetUrl: String(data.targetUrl || ''),
          section: String(data.section || ''),
          referrer: String(data.referrer || 'Direkt'),
          utmSource: String(data.utmSource || ''),
          utmMedium: String(data.utmMedium || ''),
          utmCampaign: String(data.utmCampaign || ''),
          deviceType: (data.deviceType as DeviceType) || 'desktop',
          pagePath: String(data.pagePath || '/'),
          createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
        };
      });
      setIsAuthorizedAdmin(true);
      setEvents(mapped);
    } catch (error) {
      if (isPermissionDeniedError(error)) {
        setIsAuthorizedAdmin(false);
        setEvents([]);
      } else {
        setIsAuthorizedAdmin(true);
        setLoadError('Statistiken konnten nicht geladen werden. Bitte prüfen Sie Ihre Verbindung.');
      }
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        // Error info logged cleanly while keeping the inline UI state intact
      }
    } finally {
      setLoadingEvents(false);
    }
  }, [authReady, user]);

  useEffect(() => {
    if (authReady && user) {
      void fetchAnalytics();
    }
  }, [authReady, user, fetchAnalytics]);

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const mapped = mapAuthErrorMessage(err);
      setAuthError(mapped.message);
      setShowFallbackOptions(mapped.offerRedirect);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleRedirectSignIn = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithRedirect(auth, googleProvider);
    } catch (err) {
      const mapped = mapAuthErrorMessage(err);
      setAuthError(mapped.message);
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setEvents([]);
    setIsAuthorizedAdmin(false);
    setAuthError(null);
  };

  const handleDeleteEvent = async (eventId: string) => {
    setDeletingId(eventId);
    const path = `analyticsEvents/${eventId}`;
    try {
      await deleteDoc(doc(db, 'analyticsEvents', eventId));
      setEvents((prev) => prev.filter((item) => item.id !== eventId));
    } catch (error) {
      setLoadError('Eintrag konnte nicht gelöscht werden.');
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        // Error info logged cleanly while keeping the inline error banner visible
      }
    } finally {
      setDeletingId(null);
    }
  };

  const timeFilteredEvents = useMemo(() => {
    const now = Date.now();
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    return events.filter((evt) => {
      if (dateRange === 'today') return evt.createdAtMs >= startOfToday.getTime();
      if (dateRange === '7d') return evt.createdAtMs >= now - 7 * 24 * 60 * 60 * 1000;
      if (dateRange === '30d') return evt.createdAtMs >= now - 30 * 24 * 60 * 60 * 1000;
      return true;
    });
  }, [events, dateRange]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return timeFilteredEvents.filter((evt) => {
      if (eventFilter !== 'all' && evt.eventType !== eventFilter) return false;
      if (!q) return true;
      return (
        evt.targetLabel.toLowerCase().includes(q) ||
        evt.section.toLowerCase().includes(q) ||
        evt.referrer.toLowerCase().includes(q) ||
        evt.utmSource.toLowerCase().includes(q) ||
        evt.utmCampaign.toLowerCase().includes(q) ||
        evt.visitorId.toLowerCase().includes(q)
      );
    });
  }, [timeFilteredEvents, eventFilter, searchQuery]);

  const kpis = useMemo(() => {
    const visits = timeFilteredEvents.filter((e) => e.eventType === 'page_visit');
    const uniqueVisitors = new Set(timeFilteredEvents.map((e) => e.visitorId)).size;
    const affiliateClicks = timeFilteredEvents.filter((e) => e.eventType === 'affiliate_click');
    const inquiryClicks = timeFilteredEvents.filter((e) => e.eventType === 'inquiry_click');
    const toolClicks = timeFilteredEvents.filter((e) => e.eventType === 'external_tool_click');

    const baseVisits = Math.max(visits.length, 1);
    const affiliateCtr = visits.length > 0 ? ((affiliateClicks.length / baseVisits) * 100).toFixed(1) : '0.0';
    const inquiryCtr = visits.length > 0 ? ((inquiryClicks.length / baseVisits) * 100).toFixed(1) : '0.0';

    return {
      visitsCount: visits.length,
      uniqueVisitors,
      affiliateCount: affiliateClicks.length,
      affiliateCtr,
      inquiryCount: inquiryClicks.length,
      inquiryCtr,
      toolCount: toolClicks.length,
    };
  }, [timeFilteredEvents]);

  const hourlyStats = useMemo(() => {
    const buckets = Array.from({ length: 24 }, (_, hour) => ({
      hour,
      visits: 0,
      clicks: 0,
    }));
    timeFilteredEvents.forEach((evt) => {
      const h = new Date(evt.createdAtMs).getHours();
      if (evt.eventType === 'page_visit') buckets[h].visits += 1;
      else buckets[h].clicks += 1;
    });
    const maxTotal = Math.max(...buckets.map((b) => b.visits + b.clicks), 1);
    return { buckets, maxTotal };
  }, [timeFilteredEvents]);

  const dailyStats = useMemo(() => {
    const map = new Map<string, { label: string; visits: number; affiliate: number; inquiry: number; sortMs: number }>();
    timeFilteredEvents.forEach((evt) => {
      const d = new Date(evt.createdAtMs);
      d.setHours(0, 0, 0, 0);
      const key = d.toISOString().slice(0, 10);
      const existing = map.get(key) || {
        label: formatDayKey(evt.createdAtMs),
        visits: 0,
        affiliate: 0,
        inquiry: 0,
        sortMs: d.getTime(),
      };
      if (evt.eventType === 'page_visit') existing.visits += 1;
      if (evt.eventType === 'affiliate_click') existing.affiliate += 1;
      if (evt.eventType === 'inquiry_click') existing.inquiry += 1;
      map.set(key, existing);
    });
    return Array.from(map.values())
      .sort((a, b) => a.sortMs - b.sortMs)
      .slice(-14);
  }, [timeFilteredEvents]);

  const topTargets = useMemo(() => {
    const map = new Map<string, { label: string; eventType: AnalyticsEventType; section: string; count: number }>();
    timeFilteredEvents
      .filter((e) => e.eventType !== 'page_visit')
      .forEach((evt) => {
        const key = `${evt.eventType}__${evt.targetLabel}__${evt.section}`;
        const prev = map.get(key) || {
          label: evt.targetLabel,
          eventType: evt.eventType,
          section: evt.section,
          count: 0,
        };
        prev.count += 1;
        map.set(key, prev);
      });
    return Array.from(map.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [timeFilteredEvents]);

  const handleExportCsv = () => {
    const headers = [
      'Zeitstempel',
      'Ereignis',
      'Ziel-Label',
      'Bereich',
      'Ziel-URL',
      'Referrer',
      'UTM-Quelle',
      'UTM-Kampagne',
      'Gerät',
      'Besucher-ID',
    ];
    const rows = filteredEvents.map((e) => [
      new Date(e.createdAtMs).toISOString(),
      EVENT_TYPE_LABELS[e.eventType],
      `"${e.targetLabel.replace(/"/g, '""')}"`,
      e.section,
      `"${e.targetUrl.replace(/"/g, '""')}"`,
      e.referrer,
      e.utmSource,
      e.utmCampaign,
      e.deviceType,
      e.visitorId,
    ]);
    const csv = [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pv-ratgeber-statistik-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0F172A] flex flex-col">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Zur Webseite</span>
            </button>
            <span className="text-sm font-semibold text-slate-900 truncate">
              PV-Ratgeber / Admin-Statistik
            </span>
          </div>

          {user && (
            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden sm:inline text-xs text-slate-600">
                {user.email}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 bg-white hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Abmelden</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {!authReady || (user && isAuthorizedAdmin === null) ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-600">
            Anmeldestatus und Berechtigung werden geprüft…
          </div>
        ) : !user ? (
          <div className="max-w-md mx-auto mt-12 bg-white border border-slate-200 rounded-xl p-8 space-y-6">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">
                Geschützter Admin-Bereich
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Melden Sie sich mit einem autorisierten Administratorkonto an, um
                Besucherzahlen, Besuchszeiten sowie Anfrage- und Affiliate-Klicks einzusehen.
              </p>
            </div>

            {authError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 leading-relaxed">
                {authError}
              </div>
            )}

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => void handleGoogleSignIn()}
                disabled={authLoading}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-slate-900 hover:bg-amber-700 disabled:opacity-60 rounded-lg transition-colors"
              >
                {authLoading ? 'Anmeldung läuft…' : 'Mit Google-Konto anmelden'}
              </button>

              {inIframe && (
                <a
                  href={adminStandaloneUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Falls blockiert: Login in neuem Browser-Tab öffnen</span>
                </a>
              )}

              {!inIframe && showFallbackOptions && (
                <button
                  type="button"
                  onClick={() => void handleGoogleRedirectSignIn()}
                  disabled={authLoading}
                  className="w-full py-2 px-4 text-xs font-medium text-slate-700 border border-slate-200 bg-white hover:bg-slate-50 rounded-lg transition-colors"
                >
                  Alternativ per Weiterleitung anmelden
                </button>
              )}
            </div>
          </div>
        ) : !isAuthorizedAdmin ? (
          <div className="max-w-md mx-auto mt-12 bg-white border border-red-200 rounded-xl p-8 space-y-4">
            <h1 className="text-xl font-bold text-slate-900">Zugriff verweigert</h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Das aktuell angemeldete Konto besitzt keine Administratorrechte für diese Auswertung.
              Bitte melden Sie sich mit einem autorisierten Administratorkonto an.
            </p>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
            >
              Abmelden und Konto wechseln
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Besucher- &amp; Klick-Statistik
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  Auswertung der Seitenaufrufe, Uhrzeiten sowie tatsächlicher Klicks auf
                  Anfrage-Links und Solarhandel24-Affiliate-Weiterleitungen.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                  {(
                    [
                      { id: 'today', label: 'Heute' },
                      { id: '7d', label: '7 Tage' },
                      { id: '30d', label: '30 Tage' },
                      { id: 'all', label: 'Gesamt' },
                    ] as const
                  ).map((range) => (
                    <button
                      key={range.id}
                      type="button"
                      onClick={() => setDateRange(range.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        dateRange === range.id
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => void fetchAnalytics()}
                  disabled={loadingEvents}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${loadingEvents ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Aktualisieren</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={filteredEvents.length === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>CSV exportieren</span>
                </button>
              </div>
            </div>

            {loadError && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
                {loadError}
              </div>
            )}

            {/* 4-Column KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                <div className="text-xs text-slate-500">Seitenbesuche</div>
                <div
                  className="text-3xl font-bold text-slate-900 tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {kpis.visitsCount}
                </div>
                <div className="text-xs text-slate-500 tabular-nums">
                  {kpis.uniqueVisitors} eindeutige Besucher-IDs
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                <div className="text-xs text-slate-500">Solarhandel24 / Affiliate-Klicks</div>
                <div
                  className="text-3xl font-bold text-amber-700 tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {kpis.affiliateCount}
                </div>
                <div className="text-xs text-slate-500 tabular-nums">
                  Klickrate: {kpis.affiliateCtr} % der Besuche
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                <div className="text-xs text-slate-500">Anfrage-Klicks (Fachbetrieb)</div>
                <div
                  className="text-3xl font-bold text-emerald-700 tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {kpis.inquiryCount}
                </div>
                <div className="text-xs text-slate-500 tabular-nums">
                  Klickrate: {kpis.inquiryCtr} % der Besuche
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                <div className="text-xs text-slate-500">Externe Tools (PVGIS etc.)</div>
                <div
                  className="text-3xl font-bold text-slate-900 tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {kpis.toolCount}
                </div>
                <div className="text-xs text-slate-500">Ausgehende Tool-Aufrufe</div>
              </div>
            </div>

            {/* Time Distribution + Top Links */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Hourly Activity (Wann besuchen & klicken Leute?) */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Besuchs- &amp; Klickzeiten nach Tageszeit (00–23 Uhr)
                    </h2>
                    <p className="text-xs text-slate-500">
                      Grau: Seitenbesuche · Bernstein: Klicks auf Anfrage- &amp; Affiliate-Links
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-12 sm:grid-cols-[repeat(24,minmax(0,1fr))] gap-1 items-end h-36 pt-2">
                  {hourlyStats.buckets.map((b) => {
                    const total = b.visits + b.clicks;
                    const visitPct = Math.round((b.visits / hourlyStats.maxTotal) * 100);
                    const clickPct = Math.round((b.clicks / hourlyStats.maxTotal) * 100);
                    return (
                      <div
                        key={b.hour}
                        title={`${String(b.hour).padStart(2, '0')}:00 Uhr – ${b.visits} Besuche, ${b.clicks} Klicks`}
                        className="flex flex-col items-center gap-1 h-full justify-end"
                      >
                        <div className="w-full flex flex-col justify-end h-24 bg-slate-100 rounded-t-xs overflow-hidden">
                          {total > 0 && (
                            <>
                              <div
                                className="w-full bg-amber-600"
                                style={{ height: `${Math.max(b.clicks > 0 ? 6 : 0, clickPct)}%` }}
                              />
                              <div
                                className="w-full bg-slate-700"
                                style={{ height: `${Math.max(b.visits > 0 ? 6 : 0, visitPct)}%` }}
                              />
                            </>
                          )}
                        </div>
                        <span
                          className="text-[10px] text-slate-500 tabular-nums"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {b.hour % 3 === 0 ? String(b.hour).padStart(2, '0') : ''}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {dailyStats.length > 0 && (
                  <div className="pt-4 border-t border-slate-200 space-y-2">
                    <div className="text-xs font-semibold text-slate-700">
                      Letzte Tage im Überblick
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {dailyStats.map((d) => (
                        <div
                          key={d.label}
                          className="px-3 py-1.5 rounded-lg bg-[#F8F9FA] border border-slate-200 text-xs tabular-nums"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          <span className="font-semibold text-slate-900">{d.label}:</span>{' '}
                          <span className="text-slate-600">{d.visits} Bes.</span> ·{' '}
                          <span className="text-amber-700">{d.affiliate} Aff.</span> ·{' '}
                          <span className="text-emerald-700">{d.inquiry} Anfr.</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Top Clicked Links */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Meistgeklickte Links &amp; Bereiche
                  </h2>
                  <p className="text-xs text-slate-500">
                    Welche Weiterleitungen und Anfrage-Buttons wirklich geklickt werden
                  </p>
                </div>

                {topTargets.length > 0 ? (
                  <div className="divide-y divide-slate-200">
                    {topTargets.map((item) => (
                      <div
                        key={`${item.eventType}-${item.label}-${item.section}`}
                        className="py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {EVENT_TYPE_LABELS[item.eventType]} · Bereich: {item.section}
                          </div>
                        </div>
                        <span
                          className="text-sm font-bold text-slate-900 tabular-nums shrink-0"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {item.count}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 text-center text-xs text-slate-500">
                    Im gewählten Zeitraum wurden noch keine Link-Klicks erfasst.
                  </div>
                )}
              </div>
            </div>

            {/* Event Log Table */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'all', label: 'Alle Ereignisse' },
                      { id: 'page_visit', label: 'Besuche' },
                      { id: 'affiliate_click', label: 'Solarhandel24 / Affiliate' },
                      { id: 'inquiry_click', label: 'Anfrage-Klicks' },
                      { id: 'external_tool_click', label: 'Tools' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setEventFilter(f.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                        eventFilter === f.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <label className="relative block w-full md:w-72">
                  <span className="sr-only">Ereignisse durchsuchen</span>
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Link, Bereich, UTM oder Quelle suchen…"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8F9FA] border border-slate-200 rounded-lg focus:outline-none focus:border-amber-600"
                  />
                </label>
              </div>

              {loadingEvents ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  Statistikdaten werden geladen…
                </div>
              ) : filteredEvents.length === 0 ? (
                <div className="p-10 text-center space-y-2">
                  <div className="text-sm font-semibold text-slate-800">
                    Noch keine passenden Einträge vorhanden
                  </div>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Sobald Besucher die Hauptseite aufrufen oder auf Anfrage- bzw.
                    Solarhandel24-Links klicken, erscheinen alle Zeitstempel und Ziel-URLs hier
                    automatisch.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[820px]">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-4">Datum &amp; Uhrzeit</th>
                        <th className="py-3 px-4">Ereignis</th>
                        <th className="py-3 px-4">Geklickter Link / Ziel</th>
                        <th className="py-3 px-4">Bereich</th>
                        <th className="py-3 px-4">Quelle / UTM</th>
                        <th className="py-3 px-4">Gerät</th>
                        <th className="py-3 px-4 text-right">Aktion</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs text-slate-700">
                      {filteredEvents.slice(0, 150).map((evt) => (
                        <tr key={evt.id} className="hover:bg-slate-50/70">
                          <td
                            className="py-2.5 px-4 whitespace-nowrap tabular-nums text-slate-900"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {formatDateTime(evt.createdAtMs)}
                          </td>
                          <td className="py-2.5 px-4 whitespace-nowrap">
                            <span
                              className={`inline-block px-2 py-0.5 rounded border text-[11px] font-medium ${EVENT_BADGE_STYLES[evt.eventType]}`}
                            >
                              {EVENT_TYPE_LABELS[evt.eventType]}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 max-w-xs">
                            <div className="font-medium text-slate-900 truncate">
                              {evt.targetLabel}
                            </div>
                            {evt.targetUrl && (
                              <div className="text-[11px] text-slate-500 truncate flex items-center gap-1">
                                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span className="truncate">{evt.targetUrl}</span>
                              </div>
                            )}
                          </td>
                          <td className="py-2.5 px-4 whitespace-nowrap text-slate-600">
                            {evt.section}
                          </td>
                          <td className="py-2.5 px-4 whitespace-nowrap text-slate-600">
                            {evt.utmCampaign
                              ? `${evt.utmSource || 'utm'} / ${evt.utmCampaign}`
                              : evt.utmSource || evt.referrer}
                          </td>
                          <td className="py-2.5 px-4 whitespace-nowrap text-slate-600 capitalize">
                            {evt.deviceType}
                          </td>
                          <td className="py-2.5 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => void handleDeleteEvent(evt.id)}
                              disabled={deletingId === evt.id}
                              aria-label="Eintrag löschen"
                              className="inline-flex items-center justify-center w-8 h-8 rounded-md text-slate-400 hover:text-red-700 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
