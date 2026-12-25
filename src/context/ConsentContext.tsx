import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CookieConsentState,
  readSavedConsent,
  saveConsentState,
  applyGoogleConsent,
  loadAdSenseIfConsented,
  clearOptionalCookies,
} from '../utils/consent';
import { LegalDocKey } from '../data/legalContent';

interface ConsentContextValue {
  consent: CookieConsentState | null;
  hasDecided: boolean;
  isPreferencesOpen: boolean;
  activePolicyModal: LegalDocKey | null;
  openPreferences: () => void;
  closePreferences: () => void;
  openPolicyModal: (doc: LegalDocKey) => void;
  closePolicyModal: () => void;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (prefs: { analytics: boolean; marketing: boolean }) => void;
}

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

export const ConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [consent, setConsent] = useState<CookieConsentState | null>(() => readSavedConsent());
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [activePolicyModal, setActivePolicyModal] = useState<LegalDocKey | null>(null);

  useEffect(() => {
    if (consent) {
      applyGoogleConsent(consent.analytics, consent.marketing);
      if (consent.marketing) {
        loadAdSenseIfConsented(true);
      }
    }
  }, [consent]);

  const applyAndPersist = useCallback((analytics: boolean, marketing: boolean) => {
    const next = saveConsentState(analytics, marketing);
    setConsent(next);
    applyGoogleConsent(analytics, marketing);
    if (marketing) {
      loadAdSenseIfConsented(true);
    }
    if (!analytics || !marketing) {
      clearOptionalCookies();
    }
    setIsPreferencesOpen(false);
  }, []);

  const acceptAll = useCallback(() => {
    applyAndPersist(true, true);
  }, [applyAndPersist]);

  const rejectOptional = useCallback(() => {
    applyAndPersist(false, false);
  }, [applyAndPersist]);

  const savePreferences = useCallback(
    ({ analytics, marketing }: { analytics: boolean; marketing: boolean }) => {
      applyAndPersist(analytics, marketing);
    },
    [applyAndPersist]
  );

  return (
    <ConsentContext.Provider
      value={{
        consent,
        hasDecided: consent !== null,
        isPreferencesOpen,
        activePolicyModal,
        openPreferences: () => setIsPreferencesOpen(true),
        closePreferences: () => setIsPreferencesOpen(false),
        openPolicyModal: (doc) => setActivePolicyModal(doc),
        closePolicyModal: () => setActivePolicyModal(null),
        acceptAll,
        rejectOptional,
        savePreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
};

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error('useConsent must be used within a ConsentProvider');
  }
  return ctx;
}
