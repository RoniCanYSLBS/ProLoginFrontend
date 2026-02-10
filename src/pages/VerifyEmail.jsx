import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function VerifyEmail() {
  const { token } = useParams();
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetch(`http://localhost:5000/api/auth/verify/${token}`)
      .then(res => res.json())
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"));
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      {status === "loading" && <p className="text-xl animate-pulse">Doğrulanıyor...</p>}
      {status === "success" && (
        <div className="text-center">
          <h1 className="text-3xl font-bold text-green-400">🎉 Hesap doğrulandı!</h1>
          <p className="mt-4">Artık giriş yapabilirsin.</p>
        </div>
      )}
      {status === "error" && (
        <p className="text-red-400">❌ Geçersiz veya süresi dolmuş bağlantı.</p>
      )}
    </div>
  );
}