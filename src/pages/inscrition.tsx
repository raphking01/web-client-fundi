import { Fragment, useState, type ChangeEvent, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
// @ts-expect-error authActions is JavaScript and has no declaration file.
import { registerClient } from "../features/auth/authActions";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  UserPlus,
  Check,
} from "lucide-react";

function Register() {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading } = useSelector(
    (state: { auth: { loading: boolean } }) => state.auth
  );

  const [apiError, setApiError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateStep1 = () => {
    if (!formData.fullName.trim()) {
      alert("Veuillez entrer votre nom complet.");
      return false;
    }
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      alert("Veuillez entrer une adresse e-mail valide.");
      return false;
    }
    if (!formData.phone.trim()) {
      alert("Veuillez entrer votre numéro de téléphone.");
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (formData.password.length < 8) {
      alert("Le mot de passe doit contenir au moins 8 caractères.");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas.");
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setStep((s) => Math.min(s + 1, 3));
  };

  const handleBack = () => {
    setStep((s) => Math.max(s - 1, 1));
  };

const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    alert("Les mots de passe ne correspondent pas.");
    return;
  }

  if (!acceptTerms) {
    alert("Veuillez accepter les conditions d'utilisation.");
    return;
  }

  setApiError(null);

  const clientData = {
    name: formData.fullName.trim(),
    email: formData.email.trim(),
    phone: formData.phone.trim(),
    password: formData.password,
  };

  try {
    const response = await dispatch(
      registerClient(clientData)
    ).unwrap();

    console.log("Inscription réussie :", response);

    navigate("/otp", {
      replace: true,
      state: {
        email: clientData.email,
        userId: response.data?.userId || response.userId,
      },
    });

  } catch (err) {
    console.error("Erreur inscription :", err);
    const requestError = err as { message?: string; error?: string };

    setApiError(
      requestError.message ||
      requestError.error ||
      "Une erreur est survenue lors de l'inscription."
    );
  }
};

  const inputStyle =
    "w-full h-12 pl-11 pr-4 rounded-xl border border-gray-200 outline-none text-sm text-gray-800 focus:border-[#D32F2F] focus:ring-4 focus:ring-red-50 transition bg-white";

  const steps = [
    { id: 1, label: "Informations" },
    { id: 2, label: "Sécurité" },
    { id: 3, label: "Confirmation" },
  ];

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

        <div className="text-sm text-gray-500">
          Déjà un compte ?
          <a
            href="/login"
            className="ml-2 text-[#D32F2F] font-bold hover:underline"
          >
            Se connecter
          </a>
        </div>
      </nav>

      {/* MAIN */}
      <main className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-14 items-center">
          {/* LEFT CONTENT */}
          <div className="hidden lg:block">
            <span className="inline-flex items-center gap-2 bg-red-50 text-[#D32F2F] px-4 py-2 rounded-full text-sm font-semibold mb-7">
              <UserPlus size={17} />
              Rejoignez la communauté Fundi
            </span>

            <h1 className="text-5xl font-extrabold leading-tight text-gray-900 mb-6">
              Vos travaux méritent
              <span className="block text-[#D32F2F]">les bons artisans.</span>
            </h1>

            <p className="text-gray-500 text-lg leading-8 max-w-lg mb-10">
              Créez votre compte Fundi et accédez facilement à un réseau
              d'artisans qualifiés pour tous vos besoins en plomberie,
              électricité, peinture et bien plus encore.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-[#D32F2F]">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Des artisans vérifiés
                  </h3>
                  <p className="text-sm text-gray-500">
                    Trouvez des professionnels de confiance.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-[#D32F2F]">
                  <UserPlus size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Inscription simple et rapide
                  </h3>
                  <p className="text-sm text-gray-500">
                    Créez votre compte en quelques minutes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* REGISTER FORM */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7 sm:p-9 w-full max-w-md mx-auto">
            <div className="mb-7">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Créer un compte
              </h2>

              <p className="text-gray-500 text-sm">
                Rejoignez Fundi et trouvez votre artisan.
              </p>
            </div>

            {/* STEPPER */}
            <div className="flex items-center justify-between mb-7">
              {steps.map((s, index) => (
                <Fragment key={s.id}>
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition ${
                        step > s.id
                          ? "bg-[#D32F2F] text-white"
                          : step === s.id
                            ? "bg-red-50 text-[#D32F2F] border-2 border-[#D32F2F]"
                            : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {step > s.id ? <Check size={16} /> : s.id}
                    </div>
                    <span
                      className={`text-[11px] font-semibold ${
                        step >= s.id ? "text-gray-700" : "text-gray-400"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 mb-5 ${
                        step > s.id ? "bg-[#D32F2F]" : "bg-gray-200"
                      }`}
                    />
                  )}
                </Fragment>
              ))}
            </div>

            {apiError && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-sm">
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* STEP 1 : INFOS PERSONNELLES */}
              {step === 1 && (
                <>
                  {/* FULL NAME */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom complet
                    </label>

                    <div className="relative">
                      <User
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="text"
                        name="fullName"
                        placeholder="Votre nom complet"
                        value={formData.fullName}
                        onChange={handleChange}
                        className={inputStyle}
                        required
                      />
                    </div>
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Adresse e-mail
                    </label>

                    <div className="relative">
                      <Mail
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="email"
                        name="email"
                        placeholder="exemple@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={inputStyle}
                        required
                      />
                    </div>
                  </div>

                  {/* PHONE */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Numéro de téléphone
                    </label>

                    <div className="relative">
                      <Phone
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="tel"
                        name="phone"
                        placeholder="+243 000 000 000"
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputStyle}
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {/* STEP 2 : SÉCURITÉ */}
              {step === 2 && (
                <>
                  {/* PASSWORD */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Mot de passe
                    </label>

                    <div className="relative">
                      <Lock
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="Créer un mot de passe"
                        value={formData.password}
                        onChange={handleChange}
                        className={`${inputStyle} pr-12`}
                        minLength={8}
                        required
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                      >
                        {showPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>

                    <p className="text-xs text-gray-400 mt-2">
                      Minimum 8 caractères.
                    </p>
                  </div>

                  {/* CONFIRM PASSWORD */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Confirmer le mot de passe
                    </label>

                    <div className="relative">
                      <Lock
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="Confirmer votre mot de passe"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className={`${inputStyle} pr-12`}
                        required
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* STEP 3 : CONFIRMATION */}
              {step === 3 && (
                <>
                  <div className="bg-gray-50 rounded-xl p-4 space-y-3 text-sm">
                    <div className="flex justify-between gap-3">
                      <span className="text-gray-500">Nom complet</span>
                      <span className="font-semibold text-gray-900 text-right">
                        {formData.fullName || "—"}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-gray-500">E-mail</span>
                      <span className="font-semibold text-gray-900 text-right break-all">
                        {formData.email || "—"}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-gray-500">Téléphone</span>
                      <span className="font-semibold text-gray-900 text-right">
                        {formData.phone || "—"}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-gray-500">Mot de passe</span>
                      <span className="font-semibold text-gray-900">
                        {"•".repeat(formData.password.length || 0)}
                      </span>
                    </div>
                  </div>

                  {/* TERMS */}
                  <div className="flex items-start gap-3 pt-2">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#D32F2F]"
                    />

                    <label
                      htmlFor="terms"
                      className="text-xs text-gray-500 leading-5"
                    >
                      J'accepte les{" "}
                      <a href="/terms" className="text-[#D32F2F] font-semibold">
                        conditions d'utilisation
                      </a>{" "}
                      et la{" "}
                      <a
                        href="/privacy"
                        className="text-[#D32F2F] font-semibold"
                      >
                        politique de confidentialité
                      </a>{" "}
                      de Fundi.
                    </label>
                  </div>
                </>
              )}

              {/* NAVIGATION BUTTONS */}
              <div className="flex gap-3 pt-2">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="h-14 px-5 rounded-xl border border-gray-200 text-gray-700 font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition"
                  >
                    <ArrowLeft size={18} />
                    Retour
                  </button>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 h-14 bg-[#D32F2F] hover:bg-[#B71C1C] text-white font-bold rounded-xl flex items-center justify-center gap-3 transition shadow-lg shadow-red-100"
                  >
                    Continuer
                    <ArrowRight size={19} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 h-14 bg-[#D32F2F] hover:bg-[#B71C1C] text-white font-bold rounded-xl flex items-center justify-center gap-3 transition shadow-lg shadow-red-100 disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Création du compte...
                      </>
                    ) : (
                      <>
                        Créer mon compte
                        <ArrowRight size={19} />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">
              Vous avez déjà un compte ?
              <a
                href="/login"
                className="ml-1 font-bold text-[#D32F2F] hover:underline"
              >
                Connectez-vous
              </a>
            </div>

            <div className="mt-7 pt-5 border-t border-gray-100 flex justify-center items-center gap-2 text-xs text-gray-400">
              <ShieldCheck size={15} />
              Vos informations sont protégées.
            </div>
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

export default Register;
