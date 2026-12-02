"use client";

import Link from "next/link";

export default function SignInPage() {
  const handleNeonLogin = (provider: "google" | "github" | "passkey") => {
    // Aquí conectarás la lógica del cliente nativo de Neon cuando avances en el tutorial.
    console.log(`Iniciando sesión con: ${provider}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-purple-100 max-w-md w-full">
        {/* Encabezado */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="text-sm font-semibold text-purple-600 hover:text-purple-700 mb-2 inline-block"
          >
            &larr; Volver al inicio
          </Link>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Bienvenido de nuevo
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Gestiona tu inventario con Neon Auth
          </p>
        </div>

        {/* Botones de Proveedores de Autenticación */}
        <div className="space-y-4">
          <button
            onClick={() => handleNeonLogin("google")}
            className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-3 rounded-xl font-medium transition-colors shadow-sm"
          >
            {/* Icono simple o texto de Google */}
            <span>Continuar con Google</span>
          </button>

          <button
            onClick={() => handleNeonLogin("github")}
            className="w-full flex items-center justify-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-4 py-3 rounded-xl font-medium transition-colors shadow-sm"
          >
            <span>Continuar con GitHub</span>
          </button>
        </div>

        {/* Separador */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-400">
              Seguridad integrada
            </span>
          </div>
        </div>

        <p className="text-xs text-center text-gray-400">
          Tus datos se almacenan directamente en el esquema seguro de tu base de
          datos Postgres.
        </p>
      </div>
    </div>
  );
}
