import React from "react";
import DesktopPortal from "./components/DesktopPortal";
import MobileWallet from "./components/MobileWallet";
import { useDemoController } from "./demo/useDemoController";

export default function App() {
  const demo = useDemoController();

  return (
    <div className="min-h-screen bg-slate-100 flex overflow-hidden relative">
      {/* Desktop */}
      <div className="flex-1 relative z-10">
        <DesktopPortal
  state={demo.state}
  actions={{
    proceedFromWelcome: demo.proceedFromWelcome,
    signIn: demo.signIn,
    completeFakeLogin: demo.completeFakeLogin,
    startVerification: demo.startVerification,
    scanQrCode: demo.scanQrCode,
    resetDemo: demo.resetDemo,
  }}
/>
      </div>

      {/* Mobile Wallet */}
      <MobileWallet
        state={demo.state}
        open={demo.mobileOpen}
        selectedCredential={demo.selectedCredential}
        onSelectCredential={demo.setSelectedCredential}
        onSign={demo.signAndPresent}
      />

      {/* Standards - static text only (safe) */}
      <div className="fixed bottom-4 left-4 z-50 text-[10px] uppercase tracking-widest text-slate-400">
        eIDAS 2.0 · OIDC4VP · W3C VC
      </div>

      {/* Demo Label */}
      <div className="fixed bottom-4 right-4 z-50 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-xs font-bold shadow">
        UX DEMO - NO LIVE DATA
      </div>
    </div>
  );
}
