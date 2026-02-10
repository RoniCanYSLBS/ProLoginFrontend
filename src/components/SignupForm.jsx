import { useState } from "react";
import { Link } from "react-router-dom";

const passwordRegex =
  /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,25}$/;

export default function SignupForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (username.length < 8) {
      setError("Kullanıcı adı en az 8 karakter olmalıdır.");
      return;
    }

    if (!passwordRegex.test(password)) {
      setError(
        "Şifre 8–25 karakter olmalı ve harf, sayı, özel karakter içermelidir."
      );
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Kayıt başarısız");
      }

      setSuccess(
        "Kayıt başarılı 🎉 Lütfen e-posta adresine gelen doğrulama linkine tıkla."
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl animate-fadeIn">
      <h2 className="text-3xl font-bold text-center text-white mb-6">
        Kayıt Ol
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          placeholder="Kullanıcı Adı (en az 8 karakter)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="email"
          placeholder="E-posta"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="password"
          placeholder="Şifre (harf + sayı + özel, 8–25)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {error && (
          <p className="text-red-400 text-sm text-center animate-fadeIn">
            {error}
          </p>
        )}

        {success && (
          <p className="text-green-400 text-sm text-center animate-fadeIn">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition text-white font-semibold"
        >
          {loading ? "Kayıt Yapılıyor..." : "Kayıt Ol"}
        </button>
      </form>

      <p className="text-sm text-center mt-6 text-gray-300">
        Zaten hesabın var mı?{" "}
        <Link to="/login" className="text-indigo-400 hover:underline">
          Giriş Yap
        </Link>
      </p>
    </div>
  );
}