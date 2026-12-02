"use client";

import React, { createContext, useContext, useState } from "react";

// Creamos el contexto de autenticación nativo
const AuthContext = createContext<any>(null);

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Simulamos el estado del usuario local basado en tu cuenta activa
  const [user] = useState({
    id: "81fbddbf-371e-4172-b3fa-5cb0470a84a9",
    name: "Luigi",
    email: "luigui1008@gmail.com",
  });

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: true }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado por si necesitas leer el usuario en tus páginas más adelante
export const useNeonAuth = () => useContext(AuthContext);
