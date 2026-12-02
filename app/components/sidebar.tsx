"use client";
import { BarChart3, Package, Plus, Settings, User } from "lucide-react";
import Link from "next/link"; // <-- Único import que se queda además de lucide

export default function Sidebar({
  currentPath = "/dashboard",
}: {
  currentPath: string;
}) {
  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "Inventory", href: "/inventory", icon: Package },
    { name: "Add Product", href: "/add-product", icon: Plus },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="fixed left-0 top-0 bg-gray-900 text-white w-64 min-h-screen p-6 z-10 flex flex-col justify-between">
      <div>
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="w-7 h-7" />
            <span className="text-lg font-semibold">Inventory App</span>
          </div>
        </div>

        <nav className="space-y-1">
          <div className="text-sm font-semibold text-gray-400 uppercase mb-2">
            Inventory
          </div>
          {navigation.map((item, key) => {
            const IconComponent = item.icon;
            const isActive = currentPath === item.href;
            return (
              <Link
                href={item.href}
                key={key}
                className={`flex items-center space-x-3 py-2 px-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-purple-100 text-gray-800"
                    : "hover:bg-gray-800 text-gray-300"
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span className="text-sm">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div>
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white">
            <User className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-200">Luigi</span>
            <span className="text-xs text-gray-400">luigui1008@gmail.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}
