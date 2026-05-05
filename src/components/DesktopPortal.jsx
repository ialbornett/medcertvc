import React from "react";
import { DEMO_STATES } from "../demo/useDemoController";
import {
  ShieldCheck,
  ChevronRight,
  Loader2,
  CheckCircle2,
  Smartphone,
} from "../ui/Icon";
/* =========================
   DEMO ASSETS
   ========================= */
const ASSETS = {
  LOGIN_BG:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070",
  PROFILE_PIC:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256&h=256",
};

/* =========================
   QR ILLUSTRATION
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

export default function DesktopPortal({ state, actions }) {
  const isVerified = state === DEMO_STATES.DASHBOARD_VERIFIED;

  return (
    <div className="flex-1 flex flex-col bg-slate-100 overflow-hidden relative">
      {/* ================= Header ================= */}
      {state !== DEMO_STATES.LOGIN && (
<header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm">
  {/* Left: App brand */}
  <div className="flex items-center gap-3 font-bold text-slate-900">
    <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center">
      <ShieldCheck size="sm" className="text-white" />
    </div>
    <span className="tracking-tight">
      Client<span className="text-indigo-600">Hub</span>
    </span>
  </div>

  {/* Center: Primary navigation (dummy) */}
  <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-widest font-bold">
    <span className="text-indigo-600 cursor-default">
      Dashboard
    </span>
    <span className="text-slate-500 hover:text-indigo-600 cursor-pointer transition-colors">
      Documents
    </span>
    <span className="text-slate-500 hover:text-indigo-600 cursor-pointer transition-colors">
      Public Services
    </span>
  </nav>

  {/* Right: User */}
  <div className="flex items-center gap-3">
    <div className="text-right hidden sm:block">
      <p className="text-sm font-bold text-slate-900 leading-none">
        Alex Reid
      </p>
      <p className="text-[11px] text-slate-400 mt-1">
        Client ID Lv 3
      </p>
    </div>
    <img
      src={ASSETS.PROFILE_PIC}
      alt="Profile"
      className="w-9 h-9 rounded-full object-cover border border-slate-200 shadow-sm"
    />
  </div>
</header>

      )}

      {/* ================= Main ================= */}
      <main className="flex-1 flex items-center justify-center p-10 relative">
 {/* ---------- WELCOME ---------- */}
{state === DEMO_STATES.WELCOME && (
  <div
    className="w-full min-h-screen flex items-center justify-center bg-cover bg-center"
    style={{
      backgroundImage: `linear-gradient(
        rgba(15, 23, 42, 0.85),
        rgba(15, 23, 42, 0.9)
      ), url(${ASSETS.LOGIN_BG})`,
    }}
  >
    <div className="bg-white p-12 rounded-3xl shadow-2xl w-full max-w-3xl animate-zoom">
      <h1 className="text-3xl font-extrabold text-slate-900 mb-6">
        Medical Certificates as Verifiable Credentials
      </h1>

      <p className="text-lg text-slate-600 mb-4">
        This is a demo of how medical certificates can become verifiable
        credentials in the NZ Health sector, and be used in client journeys
        across different agencies.
      </p>

      <p className="text-lg text-slate-600 mb-8">
        In this example, <strong className="font-semibold text-slate-900">Alex Reid</strong> is the client who is using his <strong className="font-semibold text-slate-900">My Health Account</strong> to access a health services portal and present a <strong className="font-semibold text-slate-900">medical certificate </strong> 
         he is holding in a digital wallet, in his phone.
      </p>

      <button
        onClick={actions.proceedFromWelcome}
        className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition"
      >
        Start demo
      </button>
    </div>
  </div>
)}


        {/* ---------- LOGIN ---------- */}
        {state === DEMO_STATES.LOGIN && (
          <div
            className="w-full min-h-screen flex items-center justify-center bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(
                rgba(15, 23, 42, 0.85),
                rgba(15, 23, 42, 0.9)
              ), url(${ASSETS.LOGIN_BG})`,
            }}
          >
            <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md animate-zoom">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck size="lg" className="text-white" />
                </div>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  Shared Client Services
                </h1>
                <p className="text-slate-500 mt-2">
                  Secure access to health and social services
                </p>
              </div>

              <button
                onClick={actions.signIn}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition"
              >
                Sign in
                <ChevronRight size="sm" />
              </button>
            </div>
          </div>
        )}
        {/* ---------- FAKE LOGIN (EXTERNAL IDP) ---------- */}
        {state === DEMO_STATES.FAKE_LOGIN && (
          <div
            className="w-full min-h-screen flex items-center justify-center bg-slate-100 cursor-pointer"
            onClick={actions.completeFakeLogin}
          >
            {/* Use an img tag to actually render the file */}
            <img
              src="/myhealthaccount.png"
              alt="My Health Account Login"
              className="w-[90vw] h-auto shadow-2xl rounded-xl"
            />
          </div>
        )}
        {/* ---------- DASHBOARD (UNVERIFIED + VERIFIED) ---------- */}
        {(state === DEMO_STATES.DASHBOARD ||
          state === DEMO_STATES.DASHBOARD_VERIFIED) && (
          <div className="w-full max-w-5xl animate-fade">
            <h2 className="text-4xl font-extrabold mb-2 text-slate-900">
              Kia ora, Alex
            </h2>
            <p className="text-lg text-slate-500 mb-10">
              Welcome to your personalised health and social services portal.
            </p>

            <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-200 flex justify-between items-center">
              <div>
                {/* ✅ Animated verification badge */}
                <span
                  key={isVerified ? "verified" : "required"}
                  className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 animate-badge ${
                    isVerified
                      ? "text-emerald-700 bg-emerald-100"
                      : "text-amber-600 bg-amber-50"
                  }`}
                >
                  {isVerified
                    ? "Verification completed"
                    : "Verification required"}
                </span>

                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  Medical eligibility check
                </h3>
                <p className="text-slate-500 max-w-md">
                  To continue your assessment, we need to verify the medical
                  certificate stored in your phone's digital wallet.
                </p>
              </div>

              <button
                onClick={actions.startVerification}
                disabled={isVerified}
                className={`px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition shadow-lg ${
                  isVerified
                    ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                {isVerified ? "Verified" : "Verify now"}
                <Smartphone size="sm" />
              </button>
            </div>
          </div>
        )}

        {/* ---------- QR CHALLENGE ---------- */}
        {state === DEMO_STATES.QR_CHALLENGE && (
          <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-slate-200 text-center animate-zoom">
            <div
              onClick={actions.scanQrCode}
              className="mx-auto mb-8 w-80 h-80 bg-white border-4 border-slate-900 rounded-2xl flex items-center justify-center cursor-pointer hover:scale-[1.02] transition shadow-xl"
            >
              <QRIllustration className="w-[90%] h-[90%] text-slate-900" />
            </div>

            <h3 className="text-2xl font-bold mb-2">
              Scan with your digital wallet
            </h3>
            <p className="text-slate-500 max-w-sm mx-auto">
              Use your phone to securely present your medical certificate.
            </p>
          </div>
        )}

        {/* ---------- VERIFYING ---------- */}
        {state === DEMO_STATES.DESKTOP_VERIFYING && (
          <div className="text-center animate-fade">
            <Loader2
              size="lg"
              className="animate-spin text-indigo-600 mx-auto mb-6"
            />
            <h3 className="text-2xl font-bold mb-2">
              Verifying certificate
            </h3>
            <p className="text-slate-500">
              Validating against the national registry trust anchor…
            </p>
          </div>
        )}

        {/* ---------- SUCCESS (TRANSIENT) ---------- */}
        {state === DEMO_STATES.SUCCESS && (
          <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-emerald-200 text-center animate-success pointer-events-auto">
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 size="xl" />
            </div>

            <h3 className="text-3xl font-extrabold mb-3 text-slate-900">
              Medical certificate verified
            </h3>
            <p className="text-slate-500 mb-8 text-lg">
              You’re ready to continue your assessment.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
