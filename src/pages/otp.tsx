import React, { useState, useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
// @ts-expect-error authActions is JavaScript and has no declaration file.
import { verifyEmail } from "../features/auth/authActions";
import {
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Mail,
  RefreshCw,
  Lock,
  CheckCircle2,
} from "lucide-react";

// ===== TYPES =====
type OTPDigits = [string, string, string, string, string, string];

interface VerifyOTPProps {
  email?: string;
  onSuccess?: () => void;
  onVerify?: (code: string) => Promise<unknown>;
  onResend?: () => Promise<unknown>;
}

interface OTPNavigationState {
  email?: string;
  userId?: string;
}

const EMPTY_OTP: OTPDigits = ["", "", "", "", "", ""];

function VerifyOTP({
  email: emailProp,
  onSuccess,
  onVerify,
  onResend,
}: VerifyOTPProps) {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigationState = location.state as OTPNavigationState | null;
  const email = emailProp ?? navigationState?.email ?? "exemple@email.com";

  const [otp, setOtp] = useState<OTPDigits>([...EMPTY_OTP] as OTPDigits);
  const [loading, setLoading] = useState<boolean>(false);
  const [resending, setResending] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number>(60);
  const [canResend, setCanResend] = useState<boolean>(false);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Compte à rebours pour le renvoi
  useEffect(() => {
    if (countdown > 0) {
      const timer = window.setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => window.clearTimeout(timer);
    }
    setCanResend(true);
  }, [countdown]);

  // Focus automatique sur le premier champ
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (
    index: number,
    value: string
  ): void => {
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp] as OTPDigits;
    newOtp[index] = value;
    setOtp(newOtp);
    setError(null);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (value && index === 5 && newOtp.every((digit) => digit !== "")) {
      void handleSubmit(newOtp.join(""));
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ): void => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>): void => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (!/^\d{1,6}$/.test(pastedData)) return;

    const digits = pastedData.split("").slice(0, 6);
    const newOtp = [...otp] as OTPDigits;
    digits.forEach((digit, i) => {
      newOtp[i] = digit;
    });
    setOtp(newOtp);

    const nextIndex = Math.min(digits.length, 5);
    inputRefs.current[nextIndex]?.focus();

    if (newOtp.every((digit) => digit !== "")) {
      void handleSubmit(newOtp.join(""));
    }
  };

  const handleSubmit = async (code?: string): Promise<void> => {
    const otpCode = code ?? otp.join("");

    if (otpCode.length !== 6) {
      setError("Veuillez entrer le code complet à 6 chiffres.");
      return;
    }

    if (!onVerify && !navigationState?.userId) {
      setError("Session d'inscription introuvable. Veuillez vous réinscrire.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (onVerify) {
        await onVerify(otpCode);
      } else {
        await dispatch(
          verifyEmail({
            userId: navigationState?.userId,
            otpCode,
          }),
        ).unwrap();
      }

      setSuccess(true);
      onSuccess?.();
    } catch (err) {
      const requestError = err as {
        message?: string;
        data?: { message?: string };
      };
      const message =
        requestError.message ||
        requestError.data?.message ||
        "Code invalide. Veuillez réessayer.";
      setError(message);
      setOtp([...EMPTY_OTP] as OTPDigits);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async (): Promise<void> => {
    if (!canResend) return;

    setResending(true);
    setError(null);

    try {
      if (onResend) {
        await onResend();
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      setCountdown(60);
      setCanResend(false);
      setOtp([...EMPTY_OTP] as OTPDigits);
      inputRefs.current[0]?.focus();
    } catch {
      setError("Impossible de renvoyer le code. Réessayez.");
    } finally {
      setResending(false);
    }
  };

  // ===== ÉCRAN DE SUCCÈS =====
  if (success) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
        <nav className="h-20 bg-white border-b border-gray-100 flex items-center px-6 lg:px-16">
          <a href="/" className="flex items-center gap-2">
            <div className="w-11 h-11 bg-[#D32F2F] rounded-xl flex items-center justify-center text-white text-2xl font-bold">
              F
            </div>
            <span className="text-2xl font-extrabold text-gray-900">
              Fundi<span className="text-[#D32F2F]">.</span>
            </span>
          </a>
        </nav>

        <main className="flex-1 flex items-center justify-center px-5 py-12">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-9 w-full max-w-md text-center">
            <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={44} className="text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Compte vérifié !
            </h2>
            <p className="text-gray-500 text-sm mb-8 leading-6">
              Votre numéro a été confirmé avec succès. Vous allez être
              redirigé vers votre tableau de bord.
            </p>
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 w-full h-14 bg-[#D32F2F] hover:bg-[#B71C1C] text-white font-bold rounded-xl transition shadow-lg shadow-red-100"
            >
              Accéder à mon compte
              <ArrowRight size={19} />
            </a>
          </div>
        </main>

        <footer className="py-6 text-center text-xs text-gray-400 px-4">
          © 2026 Fundi RDC. Le savoir-faire des artisans congolais à portée de
          main.
        </footer>
      </div>
    );
  }

  // ===== ÉCRAN OTP =====
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
      {/* NAVBAR */}
      <nav className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 lg:px-16">
        <a href="/" className="flex items-center gap-2">
          <div className="w-11 h-11 bg-[#D32F2F] rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            F
          </div>
          <span className="text-2xl font-extrabold text-gray-900">
            Fundi<span className="text-[#D32F2F]">.</span>
          </span>
        </a>

        <a
          href="/login"
          className="text-sm text-[#D32F2F] font-bold hover:underline"
        >
          Se connecter
        </a>
      </nav>

      {/* MAIN */}
      <main className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          {/* CARD OTP */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7 sm:p-9">
            {/* ICON */}
            <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center text-[#D32F2F] mx-auto mb-6">
              <ShieldCheck size={32} />
            </div>

            {/* TITRE */}
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Vérifiez votre identité
              </h2>
              <p className="text-gray-500 text-sm leading-6">
                Nous avons envoyé un code à 6 chiffres à
              </p>
              <div className="flex items-center justify-center gap-2 mt-2 text-sm font-semibold text-gray-900">
                <Mail size={15} className="text-[#D32F2F]" />
                {email}
              </div>
              {/* <div className="flex items-center justify-center gap-2 mt-1 text-sm font-semibold text-gray-900">
                <Smartphone size={15} className="text-[#D32F2F]" />
                {phone}
              </div> */}
            </div>

            {/* ERREUR */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-sm mb-5 text-center">
                {error}
              </div>
            )}

            {/* CHAMPS OTP */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSubmit();
              }}
            >
              <div className="flex justify-center gap-2 sm:gap-3 mb-6">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    disabled={loading}
                    className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-xl font-bold rounded-xl border-2 outline-none transition bg-white text-gray-800 ${
                      digit
                        ? "border-[#D32F2F] text-[#D32F2F]"
                        : "border-gray-200"
                    } focus:border-[#D32F2F] focus:ring-4 focus:ring-red-50 disabled:opacity-60`}
                  />
                ))}
              </div>

              {/* BOUTON VALIDER */}
              <button
                type="submit"
                disabled={loading || otp.some((d) => !d)}
                className="w-full h-14 bg-[#D32F2F] hover:bg-[#B71C1C] text-white font-bold rounded-xl flex items-center justify-center gap-3 transition shadow-lg shadow-red-100 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Vérification...
                  </>
                ) : (
                  <>
                    Vérifier le code
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </form>

            {/* RENVOI */}
            <div className="mt-6 text-center">
              {canResend ? (
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resending}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#D32F2F] hover:underline disabled:opacity-60"
                >
                  <RefreshCw
                    size={15}
                    className={resending ? "animate-spin" : ""}
                  />
                  {resending ? "Envoi en cours..." : "Renvoyer le code"}
                </button>
              ) : (
                <p className="text-sm text-gray-500">
                  Renvoyer le code dans{" "}
                  <span className="font-bold text-[#D32F2F]">
                    {countdown}s
                  </span>
                </p>
              )}
            </div>

            {/* SÉPARATEUR */}
            <div className="mt-7 pt-5 border-t border-gray-100">
              <a
                href="/inscription"
                className="flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-[#D32F2F] transition font-medium"
              >
                <ArrowLeft size={15} />
                Modifier mes informations
              </a>
            </div>
          </div>

          {/* INFO SÉCURITÉ */}
          <div className="mt-6 flex justify-center items-center gap-2 text-xs text-gray-400">
            <Lock size={14} />
            Vos informations sont protégées et cryptées.
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="py-6 text-center text-xs text-gray-400 px-4">
        © 2026 Fundi RDC. Le savoir-faire des artisans congolais à portée de
        main.
      </footer>
    </div>
  );
}

export default VerifyOTP;