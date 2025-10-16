"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const demosUsers = [
    { email: "maria.garcia@empresa.com", role: "Coordinador" },
    { email: "juan.perez@empresa.comm", role: "Usuario" },
    { email: "admin@empresa.comm", role: "Admin" },
  ];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userExists = demosUsers.find((user) => user.email === email);
    if (userExists && password === userExists.role) {
      router.push("/dashboard");
    } else {
      alert(
        "Error: Correo o contraseña incorrectos. Por favor, inténtalo de nuevo."
      );
    }
  };

  return (
    // Contenedor principal para centrar el contenido
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      {/* Tarjeta de Login */}
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        {/* Encabezado */}
        <div className="flex flex-col items-center mb-6">
          <div className="bg-blue-100 p-3 rounded-full mb-3">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Iniciar Sesión</h1>
          <p className="text-gray-500 mt-1">
            Ingresa tus credenciales para acceder al sistema de reservas
          </p>
        </div>

        {/* Caja de Demo */}
        <div className="bg-slate-50 border border-slate-200 rounded-md p-4 mb-6 text-sm">
          <p className="font-semibold text-gray-700">Demo:</p>
          <p className="text-gray-600">
            La contraseña de cada usuario es su <strong>rol</strong> (respetando
            mayúsculas).
          </p>
          <ul className="list-disc list-inside mt-2 text-gray-500">
            <li>maria.garcia@empresa.com (pass: Coordinador)</li>
            <li>juan.perez@empresa.com (pass: Usuario)</li>
            <li>admin@empresa.com (pass: Admin)</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              placeholder="tu@empresa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              placeholder="Escribe el rol (ej: Admin)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-2.5 rounded-md font-semibold hover:bg-blue-800 transition-colors"
          >
            Iniciar Sesión
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          ¿No tienes una cuenta?{" "}
          <Link
            href="/registrarse"
            className="font-medium text-blue-600 hover:underline"
          >
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
}
