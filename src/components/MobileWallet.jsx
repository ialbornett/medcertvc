import React from "react";
import { DEMO_STATES } from "../demo/useDemoController";
import {
  ShieldCheck,
  CheckCircle2,
  Smartphone,
} from "../ui/Icon";

/* =========================
   QR ILLUSTRATION (NOT ICON)
   ========================= */
function QRIllustration({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <rect x="3" y="3" width="5" height="5" />
      <rect x="16" y="3" width="5" height="5" />
      <rect x="3" y="16" width="5" height="5" />
      <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
      <path d="M12 7v3a2 2 0 0 1-2 2H7" />
      <path d="M16 12h1" />
      <path d="M12 16v.01" />
    </svg>
  );
}

export default function MobileWallet({
  state,
  open,
  selectedCredential,
  onSelectCredential,
  onSign,
}) {
  return (
    <div
      className={`fixed inset-y-0 right-0 w-[420px] flex items-center justify-center transition-transform duration-500 ease-out z-50 ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* ================= Phone Shell ================= */}
      <div className="relative w-[380px] h-[760px] bg-black rounded-[48px] shadow-2xl border-[10px] border-slate-800">
        {/* Notch */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-20" />

        {/* Screen */}
        <div className="absolute inset-0 bg-white rounded-[38px] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="pt-8 px-5 pb-4 flex items-center gap-2 border-b border-slate-200">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <ShieldCheck size="sm" className="text-white" />
            </div>
            <span className="font-bold text-slate-900">
              Govt.NZ Wallet
            </span>
          </div>

          {/* Body */}
          <div className="flex-1 p-6 flex items-center justify-center">
            {/* ---------- SCANNING ---------- */}
            {state === DEMO_STATES.WALLET_SCANNING && (
              <div className="text-center">
                <div className="relative w-56 h-56 bg-white rounded-3xl mb-6 overflow-hidden shadow-inner">
                  {/* QR background */}
                  <QRIllustration className="absolute inset-0 w-full h-full text-slate-300" />

                  {/* Scan line */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-blue-500/80 animate-[scan_2s_infinite]" />

                  {/* Corner guides */}
                  <div className="absolute top-4 left-4 w-6 h-6 border-t-4 border-l-4 border-blue-500" />
                  <div className="absolute top-4 right-4 w-6 h-6 border-t-4 border-r-4 border-blue-500" />
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-b-4 border-l-4 border-blue-500" />
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-b-4 border-r-4 border-blue-500" />
                </div>

                <p className="font-bold text-lg">
                  Scanning request…
                </p>
                <p className="text-slate-500 text-sm mt-1">
                  Establishing secure channel
                </p>
              </div>
            )}

            {/* ---------- REQUEST ---------- */}
            {state === DEMO_STATES.WALLET_REQUEST && (
              <div className="text-center animate-fade">
                <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck size="lg" className="text-white" />
                </div>
                <p className="font-bold text-xl">
                  Presentation request
                </p>
                <p className="text-slate-500 text-sm mt-2">
                  Medical certificate verification
                </p>
              </div>
            )}

            {/* ---------- SELECT ---------- */}
            {state === DEMO_STATES.WALLET_SELECT && (
              <div className="w-full animate-fade">
                <p className="text-xs uppercase tracking-widest text-slate-400 mb-4">
                  Select credential
                </p>

                <div className="space-y-4 mb-8">
                  <Credential
                    title="Medical Certificate"
                    subtitle="Health Registry"
                    active={selectedCredential === "medical"}
                    onClick={() => onSelectCredential("medical")}
                  />
                  <Credential
                    title="Social Services Credential"
                    subtitle="Gov Services"
                    active={selectedCredential === "social"}
                    onClick={() => onSelectCredential("social")}
                  />
                </div>

                <button
                  onClick={onSign}
                  className="w-full bg-blue-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-500 transition text-white"
                >
                  <Smartphone size="sm" />
                  Sign & Present
                </button>

                <p className="text-[10px] text-slate-400 text-center mt-3">
                  Recommended based on request context
                </p>
              </div>
            )}

            {/* ---------- SIGNING ---------- */}
            {state === DEMO_STATES.WALLET_SIGNING && (
              <div className="text-center animate-success">
                <CheckCircle2
                  size="xl"
                  className="text-emerald-500 mx-auto mb-4"
                />
                <p className="font-bold text-lg">
                  Proof sent
                </p>
                <p className="text-slate-500 text-sm mt-1">
                  Zero‑knowledge presentation shared
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================
   Credential Card
   ========================= */
function Credential({ title, subtitle, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-2xl border cursor-pointer transition ${
        active
          ? "bg-blue-50 border-blue-500 ring-4 ring-blue-100"
          : "bg-white border-slate-200 hover:border-blue-300"
      }`}
    >
      <p className="font-bold text-slate-900">{title}</p>
      <p className="text-xs text-slate-500">{subtitle}</p>
    </div>
  );
}
