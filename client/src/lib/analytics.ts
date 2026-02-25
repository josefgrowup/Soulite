type EventData = Record<string, any>;

interface AnalyticsEvent {
  eventType: string;
  page: string;
  data: EventData;
  sessionId: string;
  deviceType: string;
  browser: string;
  viewport: string;
  referrer: string;
}

let consentGiven = false;
let sessionId = "";
let eventQueue: AnalyticsEvent[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;
const scrollMilestones = new Set<number>();
const sectionTimers = new Map<string, number>();
const MILESTONES = [10, 25, 50, 75, 90, 100];
const pageStartTime = Date.now();

function generateSessionId(): string {
  return "s_" + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

function getSessionId(): string {
  if (sessionId) return sessionId;
  const stored = sessionStorage.getItem("scs_session_id");
  const storedTime = sessionStorage.getItem("scs_session_time");
  if (stored && storedTime && Date.now() - parseInt(storedTime) < 30 * 60 * 1000) {
    sessionId = stored;
  } else {
    sessionId = generateSessionId();
    sessionStorage.setItem("scs_session_id", sessionId);
  }
  sessionStorage.setItem("scs_session_time", Date.now().toString());
  return sessionId;
}

function getDeviceType(): string {
  const w = window.innerWidth;
  if (w < 768) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function getBrowser(): string {
  const ua = navigator.userAgent;
  if (ua.includes("Chrome") && !ua.includes("Edg")) return "Chrome";
  if (ua.includes("Firefox")) return "Firefox";
  if (ua.includes("Safari") && !ua.includes("Chrome")) return "Safari";
  if (ua.includes("Edg")) return "Edge";
  return "Other";
}

function queueEvent(eventType: string, data: EventData = {}) {
  if (!consentGiven) return;
  const event: AnalyticsEvent = {
    eventType,
    page: window.location.pathname,
    data,
    sessionId: getSessionId(),
    deviceType: getDeviceType(),
    browser: getBrowser(),
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    referrer: document.referrer || "",
  };
  eventQueue.push(event);
  if (eventQueue.length >= 5) flushEvents();
  else if (!flushTimer) {
    flushTimer = setTimeout(flushEvents, 2000);
  }
}

function flushEvents() {
  if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
  if (eventQueue.length === 0) return;
  const events = [...eventQueue];
  eventQueue = [];
  const body = JSON.stringify({ events });
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/analytics/track", new Blob([body], { type: "application/json" }));
  } else {
    fetch("/api/analytics/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
  }
}

export function initAnalytics(analyticsConsent: boolean) {
  consentGiven = analyticsConsent;
  if (!analyticsConsent) {
    sessionId = "";
    eventQueue = [];
    return;
  }
  getSessionId();
  trackPageView();
  setupScrollTracking();
  setupSectionTracking();
  setupClickTracking();
  window.addEventListener("beforeunload", handleSessionEnd);
}

export function revokeAnalytics() {
  consentGiven = false;
  sessionId = "";
  eventQueue = [];
  scrollMilestones.clear();
  sectionTimers.clear();
}

function trackPageView() {
  queueEvent("page_view", { url: window.location.href, title: document.title });
}

function setupScrollTracking() {
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = Math.round((scrollTop / docHeight) * 100);
        for (const m of MILESTONES) {
          if (scrollPercent >= m && !scrollMilestones.has(m)) {
            scrollMilestones.add(m);
            queueEvent("scroll", { depth: m, timeToReach: Date.now() - pageStartTime });
          }
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}

function setupSectionTracking() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const sectionId = entry.target.getAttribute("data-section");
      if (!sectionId) return;
      if (entry.isIntersecting) {
        if (!sectionTimers.has(sectionId)) {
          sectionTimers.set(sectionId, Date.now());
          queueEvent("section_view", { section: sectionId });
        }
      } else {
        const startTime = sectionTimers.get(sectionId);
        if (startTime) {
          queueEvent("section_dwell", { section: sectionId, duration: Date.now() - startTime });
          sectionTimers.delete(sectionId);
        }
      }
    });
  }, { threshold: 0.3 });

  setTimeout(() => {
    document.querySelectorAll("[data-section]").forEach((el) => observer.observe(el));
  }, 1000);
}

let lastClickTarget = "";
let clickCount = 0;
let clickTimer: ReturnType<typeof setTimeout> | null = null;

function setupClickTracking() {
  document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    const btn = target.closest("button, a, [data-testid]");
    if (!btn) return;
    const id = btn.getAttribute("data-testid") || btn.textContent?.substring(0, 50) || "unknown";
    queueEvent("click", { element: id, page: window.location.pathname });
    if (id === lastClickTarget) {
      clickCount++;
      if (clickCount >= 3) {
        queueEvent("rage_click", { element: id, clicks: clickCount });
        clickCount = 0;
      }
    } else {
      lastClickTarget = id;
      clickCount = 1;
    }
    if (clickTimer) clearTimeout(clickTimer);
    clickTimer = setTimeout(() => { clickCount = 0; lastClickTarget = ""; }, 1000);
  });
}

export function trackFormEvent(action: string, field?: string) {
  queueEvent("form", { action, field });
}

export function trackFunnelStep(step: string) {
  queueEvent("funnel", { step });
}

function handleSessionEnd() {
  const maxScroll = Math.max(...Array.from(scrollMilestones), 0);
  queueEvent("session_end", {
    totalTime: Date.now() - pageStartTime,
    maxScroll,
    returning: !!sessionStorage.getItem("scs_returning"),
  });
  sessionStorage.setItem("scs_returning", "1");
  flushEvents();
}
