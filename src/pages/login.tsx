
import { useState, type FormEvent } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Wrench,
  ShieldCheck,
  Clock,
} from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    try {
      console.log({ email, password });

      // Intégrer ici l'API de connexion Fundi

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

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

        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-500 hidden sm:block">
            Pas encore de compte ?
          </span>
          <a
            href="/register"
            className="font-semibold text-[#D32F2F] hover:underline"
          >
            Créer un compte
          </a>
        </div>
      </nav>

      {/* MAIN */}
      <main className="flex-1 flex items-center justify-center px-5 py-12">

        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div className="hidden lg:block">

            <span className="inline-flex items-center gap-2 bg-red-50 text-[#D32F2F] px-4 py-2 rounded-full text-sm font-semibold mb-7">
              <Wrench size={16} />
              Votre plateforme de confiance
            </span>

            <h1 className="text-5xl font-extrabold leading-tight text-gray-900 mb-6">
              Trouvez rapidement
              <span className="block text-[#D32F2F]">
                un artisan qualifié.
              </span>
            </h1>

            <p className="text-gray-500 text-lg leading-8 max-w-lg mb-10">
              Besoin d'un plombier, d'un électricien ou d'un
              peintre ? Avec Fundi, trouvez facilement le bon
              professionnel pour vos travaux.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-[#D32F2F]">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Artisans qualifiés et vérifiés
                  </h3>
                  <p className="text-sm text-gray-500">
                    Des professionnels pour vos travaux.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-[#D32F2F]">
                  <Clock size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Simple et rapide
                  </h3>
                  <p className="text-sm text-gray-500">
                    Commandez un artisan en quelques étapes.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* LOGIN FORM */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-7 sm:p-10 w-full max-w-md mx-auto">

            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Heureux de vous revoir !
              </h2>
              <p className="text-gray-500 text-sm leading-6">
                Connectez-vous pour trouver votre artisan
                et suivre vos demandes de services.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Adresse e-mail
                </label>

                <div className="flex items-center h-14 px-4 border border-gray-200 rounded-xl focus-within:border-[#D32F2F] focus-within:ring-4 focus-within:ring-red-50 transition">
                  <Mail size={19} className="text-gray-400" />

                  <input
                    type="email"
                    placeholder="exemple@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-3 outline-none text-sm bg-transparent"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Mot de passe
                  </label>

                  <a
                    href="/forgot-password"
                    className="text-xs font-semibold text-[#D32F2F] hover:underline"
                  >
                    Mot de passe oublié ?
                  </a>
                </div>

                <div className="flex items-center h-14 px-4 border border-gray-200 rounded-xl focus-within:border-[#D32F2F] focus-within:ring-4 focus-within:ring-red-50 transition">
                  <Lock size={19} className="text-gray-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Votre mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-3 outline-none text-sm bg-transparent"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-[#D32F2F]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-14 bg-[#D32F2F] hover:bg-[#B71C1C] text-white font-bold rounded-xl flex items-center justify-center gap-3 transition shadow-lg shadow-red-100 disabled:opacity-60"
              >
                {loading ? "Connexion..." : "Se connecter"}
                {!loading && <ArrowRight size={19} />}
              </button>

            </form>

            <div className="mt-7 text-center text-sm text-gray-500">
              Vous n'avez pas encore de compte ?
              <a
                href="/inscription"
                className="ml-1 font-bold text-[#D32F2F] hover:underline"
              >
                Inscrivez-vous
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-center items-center gap-2 text-xs text-gray-400">
              <ShieldCheck size={15} />
              Vos informations sont protégées.
            </div>

          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="py-6 text-center text-xs text-gray-400">
        © 2026 Fundi RDC. Le savoir-faire des artisans congolais à portée de main.
      </footer>

    </div>
  );
}

export default Login;
