import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 flex flex-col">
      {/* 1. NAVBAR SUPERIOR */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-purple-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              StockMaster
            </span>
          </div>

          <nav className="flex items-center gap-6">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/inventory"
              className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors"
            >
              Inventario
            </Link>
            <Link
              href="/settings"
              className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors"
            >
              Configuración
            </Link>
            <Link
              href="/sign-in"
              className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors shadow-sm shadow-purple-200"
            >
              Iniciar Sesión
            </Link>
          </nav>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <main className="flex-1 flex flex-col justify-center max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Inventory <span className="text-purple-600">Management</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Optimiza el seguimiento de tus productos con nuestro sistema de
            gestión potente y fácil de usar. Monitorea niveles de stock, añade
            productos y obtén reportes detallados en tiempo real.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/dashboard"
              className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors shadow-md shadow-purple-200"
            >
              Ir al Panel de Control
            </Link>
            <Link
              href="/add-product"
              className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold border-2 border-purple-200 hover:bg-purple-50 transition-colors"
            >
              Añadir Producto
            </Link>
          </div>
        </div>

        {/* 3. ACCESOS RÁPIDOS (TARJETAS DE MÓDULOS) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mx-auto">
          <Link
            href="/inventory"
            className="group bg-white p-6 rounded-xl shadow-sm border border-purple-100 hover:shadow-md hover:border-purple-300 transition-all"
          >
            <div className="text-purple-600 font-bold text-lg mb-2 group-hover:translate-x-1 transition-transform flex items-center gap-1">
              📦 Ver Inventario <span>&rarr;</span>
            </div>
            <p className="text-sm text-gray-500">
              Revisa la lista completa de productos, niveles de existencias
              actuales y alertas de stock bajo.
            </p>
          </Link>

          <Link
            href="/dashboard"
            className="group bg-white p-6 rounded-xl shadow-sm border border-purple-100 hover:shadow-md hover:border-purple-300 transition-all"
          >
            <div className="text-purple-600 font-bold text-lg mb-2 group-hover:translate-x-1 transition-transform flex items-center gap-1">
              📊 Métricas y Reportes <span>&rarr;</span>
            </div>
            <p className="text-sm text-gray-500">
              Visualiza gráficos sobre el valor de tu almacén, categorías con
              más flujo y estadísticas clave.
            </p>
          </Link>

          <Link
            href="/settings"
            className="group bg-white p-6 rounded-xl shadow-sm border border-purple-100 hover:shadow-md hover:border-purple-300 transition-all"
          >
            <div className="text-purple-600 font-bold text-lg mb-2 group-hover:translate-x-1 transition-transform flex items-center gap-1">
              ⚙️ Ajustes de Sistema <span>&rarr;</span>
            </div>
            <p className="text-sm text-gray-500">
              Configura las preferencias de la aplicación, variables del sistema
              y conexión con Neon.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
