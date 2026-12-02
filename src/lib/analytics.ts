import { studioConfig } from './studio-config';
const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
let attribution: Record<string, string> = {};
export function captureAttribution() {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  attribution = Object.fromEntries(utmKeys.flatMap(key => params.get(key) ? [[key, params.get(key) ?? '']] : []));
  if (Object.keys(attribution).length) { try { sessionStorage.setItem('forma-attribution', JSON.stringify(attribution)); } catch { /* Attribution remains available in memory when storage is blocked. */ } }
  else { try { attribution = JSON.parse(sessionStorage.getItem('forma-attribution') ?? '{}') as Record<string, string>; } catch { attribution = {}; } }
}
export function track(event: 'page_view' | 'primary_cta' | 'demo_open' | 'comparison_interaction' | 'configurator_start' | 'configurator_complete' | 'whatsapp_click') {
  if (studioConfig.analytics.enabled) studioConfig.analytics.onEvent?.(event, attribution);
}
