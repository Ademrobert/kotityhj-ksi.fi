export function trackEvent(eventName, parameters = {}) {
  if (typeof window === 'undefined') return false;
  return window.tyhjennysAnalytics?.track(eventName, parameters) ?? false;
}

export function trackGenerateLead(data) {
  return trackEvent('generate_lead', {
    form_id: data.form_id || 'unknown',
    language: data.language || 'fi',
    service_type: data.service_type || 'general',
    page_path: window.location.pathname,
    source_component: data.source_component || 'form',
  });
}

export function trackClickToCall(sourceComponent) {
  return trackEvent('click_to_call', {
    page_path: window.location.pathname,
    source_component: sourceComponent || 'unknown',
  });
}

export function trackLanguageSwitch(fromLang, toLang) {
  return trackEvent('language_switch', {
    from_language: fromLang,
    to_language: toLang,
    page_path: window.location.pathname,
  });
}

export function trackFormStart(formId, language) {
  return trackEvent('form_start', {
    form_id: formId || 'unknown',
    language: language || 'fi',
    page_path: window.location.pathname,
  });
}

export function trackFormError(formId, language, errorType) {
  return trackEvent('form_error', {
    form_id: formId || 'unknown',
    language: language || 'fi',
    error_type: errorType || 'unknown',
    page_path: window.location.pathname,
  });
}
