import { useState, useCallback } from "react";

/* =========================
   DEMO STATES
   ========================= */

export const DEMO_STATES = {
  WELCOME: "WELCOME",
  LOGIN: "LOGIN",
  FAKE_LOGIN: "FAKE_LOGIN",
  DASHBOARD: "DASHBOARD",
  VERIFY_INTENT: "VERIFY_INTENT",
  QR_CHALLENGE: "QR_CHALLENGE",
  WALLET_SCANNING: "WALLET_SCANNING",
  WALLET_REQUEST: "WALLET_REQUEST",
  WALLET_SELECT: "WALLET_SELECT",
  WALLET_SIGNING: "WALLET_SIGNING",
  DESKTOP_VERIFYING: "DESKTOP_VERIFYING",
  SUCCESS: "SUCCESS",
  DASHBOARD_VERIFIED: "DASHBOARD_VERIFIED",
};

/* =========================
   TIMING UTILITY
   ========================= */

const wait = (min, max = min) => {
  return new Promise((resolve) => {
    const delay =
      Math.floor(Math.random() * (max - min + 1)) + min;
    setTimeout(resolve, delay);
  });
};

/* =========================
   DEMO CONTROLLER
   ========================= */

export function useDemoController() {
  const [state, setState] = useState(DEMO_STATES.WELCOME);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCredential, setSelectedCredential] =
    useState("medical");

  /* ---------- Actions ---------- */

  const proceedFromWelcome = useCallback(() => {
    setState(DEMO_STATES.LOGIN);
  }, []);

  const signIn = useCallback(() => {
    setState(DEMO_STATES.FAKE_LOGIN);
  }, []);
  const completeFakeLogin = useCallback(() => {
  setState(DEMO_STATES.DASHBOARD);
}, []);
  const startVerification = useCallback(async () => {
    setState(DEMO_STATES.VERIFY_INTENT);
    await wait(200, 400);
    setState(DEMO_STATES.QR_CHALLENGE);
  }, []);

  const scanQrCode = useCallback(async () => {
    setMobileOpen(true);
    setState(DEMO_STATES.WALLET_SCANNING);

    await wait(1200, 1800);
    setState(DEMO_STATES.WALLET_REQUEST);

    await wait(2400, 2700);
    setState(DEMO_STATES.WALLET_SELECT);
  }, []);

  const signAndPresent = useCallback(async () => {
    setState(DEMO_STATES.WALLET_SIGNING);

    await wait(2500, 3500);
    setMobileOpen(false);

    setState(DEMO_STATES.DESKTOP_VERIFYING);
    await wait(1800, 2600);

    setState(DEMO_STATES.SUCCESS);
    await wait(1400, 1800);

    setState(DEMO_STATES.DASHBOARD_VERIFIED);
  }, []);

  const resetDemo = useCallback(() => {
    setMobileOpen(false);
    setSelectedCredential("medical");
    setState(DEMO_STATES.DASHBOARD);
  }, []);

  /* ---------- Public API ---------- */

  return {
    state,
    mobileOpen,
    selectedCredential,

    setSelectedCredential,
    completeFakeLogin,
    proceedFromWelcome,
    signIn,
    startVerification,
    scanQrCode,
    signAndPresent,
    resetDemo,
  };
}
