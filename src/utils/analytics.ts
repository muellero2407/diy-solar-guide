import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export type AnalyticsEventType =
  | 'page_visit'
  | 'inquiry_click'
  | 'affiliate_click'
  | 'external_tool_click';

export type DeviceType = 'desktop' | 'tablet' | 'mobile';

function sanitizeString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function getOrCreateVisitorId(): string {
  const storageKey = 'pv_ratgeber_vid';
  try {
    const existing = window.localStorage.getItem(storageKey);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const randomPart =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().replace(/[^a-zA-Z0-9_-]/g, '')
        : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    const id = `v_${randomPart}`.slice(0, 48);
    window.localStorage.setItem(storageKey, id);
    return id;
  } catch {
    return `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }
}

function getDeviceType(): DeviceType {
  if (typeof window === 'undefined') return 'desktop';
  const width = window.innerWidth;
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

function getReferrerHost(): string {
  if (typeof document === 'undefined' || !document.referrer) return 'Direkt';
  try {
    const refUrl = new URL(document.referrer);
    if (refUrl.hostname === window.location.hostname) return 'Intern';
    return sanitizeString(refUrl.hostname, 200) || 'Direkt';
  } catch {
    return 'Direkt';
  }
}

function generateEventId(): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/[^a-zA-Z0-9]/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 12);
  return `evt_${Date.now().toString(36)}_${rand}`;
}

export async function trackAnalyticsEvent(params: {
  eventType: AnalyticsEventType;
  targetLabel: string;
  targetUrl?: string;
  section?: string;
}): Promise<void> {
  if (typeof window === 'undefined') return;

  const search = new URLSearchParams(window.location.search);
  const eventId = generateEventId();
  const docPath = `analyticsEvents/${eventId}`;

  const payload = {
    eventType: params.eventType,
    visitorId: getOrCreateVisitorId(),
    targetLabel: sanitizeString(params.targetLabel || 'Unbenannt', 160) || 'Unbenannt',
    targetUrl: sanitizeString(params.targetUrl || '', 300),
    section: sanitizeString(params.section || 'seite', 60) || 'seite',
    referrer: getReferrerHost(),
    utmSource: sanitizeString(search.get('utm_source') || '', 80),
    utmMedium: sanitizeString(search.get('utm_medium') || '', 80),
    utmCampaign: sanitizeString(search.get('utm_campaign') || '', 100),
    deviceType: getDeviceType(),
    pagePath: sanitizeString(window.location.pathname || '/', 120) || '/',
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'analyticsEvents', eventId), payload);
  } catch (error) {
    // Log silently for public telemetry if offline/adblocked, or surface structured info in console
    try {
      handleFirestoreError(error, OperationType.CREATE, docPath);
    } catch {
      // Prevent unhandled promise rejection from breaking outbound link navigation
    }
  }
}
