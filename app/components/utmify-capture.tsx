"use client";

import { useEffect } from "react";
import { campaignParamsFromSearch, UTMIFY_STORAGE_KEY } from "../../lib/utmify";

export function UtmifyCapture() {
  useEffect(() => {
    const campaign = campaignParamsFromSearch(window.location.search);
    if (!campaign) return;

    try {
      sessionStorage.setItem(UTMIFY_STORAGE_KEY, campaign);
    } catch {
      // A URL de entrada ainda será usada no clique caso o armazenamento esteja bloqueado.
    }
  }, []);

  return null;
}
