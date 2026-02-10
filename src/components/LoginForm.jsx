import { useState } from "react";
import { Link } from "react-router-dom";

export default function LoginForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      alert("Login animasyonu çalıştı (backend bağlanınca gerçek olacak)");
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl animate-fadeIn">
      <h2 className="text-3xl font-bold text-center text-white mb-6">
        Giriş Yap
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          placeholder="Kullanıcı Adı"
          required
          className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        />

        <input
          type="password"
          placeholder="Şifre"
          required
          className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition text-white font-semibold flex items-center justify-center"
        >
          {loading ? "Giriş Yapılıyor..." : "Giriş Yap"}
        </button>
      </form>

      <p className="text-sm text-center mt-6 text-gray-300">
        Hesabın yok mu?{" "}
        <Link to="/signup" className="text-indigo-400 hover:underline">
          Kayıt Ol
        </Link>
      </p>
    </div>
  );
}