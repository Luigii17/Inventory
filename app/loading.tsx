export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 animate-pulse">
      {/* Imitación de Sidebar Principal (Si lo tienes a la izquierda) */}
      <div className="fixed inset-y-0 left-0 w-64 border-r border-gray-200 bg-white p-6 hidden md:block">
        <div className="h-6 w-32 bg-gray-200 rounded mb-8"></div>
        <div className="space-y-3">
          <div className="h-8 w-full bg-gray-100 rounded-lg"></div>
          <div className="h-8 w-full bg-gray-100 rounded-lg"></div>
          <div className="h-8 w-full bg-gray-100 rounded-lg"></div>
        </div>
      </div>

      {/* Contenido Principal de Settings */}
      <main className="md:ml-64 p-8">
        {/* Encabezado */}
        <div className="mb-8">
          <div className="h-7 w-32 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-64 bg-gray-100 rounded"></div>
        </div>

        {/* Tarjeta Blanca de Account Settings */}
        <div className="max-w-6xl bg-white rounded-xl border border-gray-200 shadow-sm flex min-h-[550px] overflow-hidden">
          {/* Menú Interno (Account Settings) */}
          <aside className="w-64 border-r border-gray-100 p-6 space-y-4">
            <div className="h-4 w-28 bg-gray-200 rounded mb-6"></div>
            <div className="space-y-2">
              <div className="h-9 w-full bg-gray-100 rounded-lg"></div>
              <div className="h-9 w-full bg-gray-100 rounded-lg"></div>
              <div className="h-9 w-full bg-gray-100 rounded-lg"></div>
              <div className="h-9 w-full bg-gray-100 rounded-lg"></div>
              <div className="h-9 w-full bg-gray-100 rounded-lg"></div>
            </div>
          </aside>

          {/* Área de Contenido simulada */}
          <main className="flex-1 p-8 space-y-6">
            <div className="h-6 w-36 bg-gray-200 rounded mb-6"></div>

            <div className="space-y-4">
              <div className="h-12 w-full bg-gray-50 rounded-lg border border-gray-100"></div>
              <div className="h-12 w-full bg-gray-50 rounded-lg border border-gray-100"></div>
              <div className="h-12 w-full bg-gray-50 rounded-lg border border-gray-100"></div>
            </div>
          </main>
        </div>
      </main>
    </div>
  );
}
