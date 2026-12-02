"use client";

import { getCurrentUser } from "../lib/auth";
import { useState } from "react";
import {
  UserIcon,
  ShieldCheckIcon,
  BellIcon,
  ComputerDesktopIcon,
  Cog6ToothIcon,
  EllipsisHorizontalIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";

const user = await getCurrentUser();

interface Props {
  userEmail?: string;
}

export default function AccountSettingsUI({
  userEmail = "luigui1008@gmail.com",
}: Props) {
  const [activeTab, setActiveTab] = useState("profile");

  // Estado para las notificaciones
  const [marketingEmail, setMarketingEmail] = useState(true);

  const menuItems = [
    { id: "profile", label: "My Profile", icon: UserIcon },
    { id: "emails", label: "Emails & Auth", icon: ShieldCheckIcon },
    { id: "notifications", label: "Notifications", icon: BellIcon },
    { id: "sessions", label: "Active Sessions", icon: ComputerDesktopIcon },
    { id: "settings", label: "Settings", icon: Cog6ToothIcon },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex min-h-[550px]">
      {/* Menú Lateral Interno */}
      <aside className="w-64 border-r border-gray-100 p-6 flex flex-col gap-1">
        <h2 className="text-sm font-semibold text-gray-900 mb-4 px-3">
          Account Settings
        </h2>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Icon className="w-4 h-4 text-gray-500" />
              {item.label}
            </button>
          );
        })}
      </aside>

      {/* Área de Contenido Principal */}
      <main className="flex-1 p-8">
        {/* 1. SECCIÓN: MY PROFILE */}
        {activeTab === "profile" && (
          <div className="max-w-3xl space-y-8">
            <h2 className="text-lg font-semibold text-gray-900">My Profile</h2>

            {/* User name */}
            <div className="flex items-center justify-between pb-6 border-b border-gray-100">
              <div>
                <h3 className="text-sm font-medium text-gray-900">User name</h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  This is a display name and is not used for authentication
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-800 font-medium">
                  {user.name}
                </span>
                <button className="text-gray-500 hover:text-gray-700 p-1">
                  <PencilSquareIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Profile image */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">
                  Profile image
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Upload your own image as your avatar
                </p>
              </div>
              <div className="w-12 h-12 rounded-full overflow-hidden bg-purple-100 border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {/* 2. SECCIÓN: EMAILS & AUTH */}
        {activeTab === "emails" && (
          <div className="max-w-3xl space-y-8">
            <h2 className="text-lg font-semibold text-gray-900">
              Emails & Auth
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-700">Emails</h3>
                <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-medium rounded-lg transition-colors">
                  Add an email
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 border border-gray-200 rounded-lg bg-white">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-800 font-normal">
                    {userEmail}
                  </span>
                  <span className="px-2 py-0.5 text-[11px] font-semibold bg-gray-900 text-white rounded">
                    Primary
                  </span>
                  <span className="px-2 py-0.5 text-[11px] font-semibold bg-red-500 text-white rounded">
                    Unverified
                  </span>
                  <span className="px-2 py-0.5 text-[11px] font-medium bg-gray-100 text-gray-600 rounded">
                    Used for sign-in
                  </span>
                </div>
                <button className="text-gray-400 hover:text-gray-600 p-1">
                  <EllipsisHorizontalIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            <hr className="border-gray-100" />

            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">Password</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Update your password
                </p>
              </div>
              <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-medium rounded-lg transition-colors">
                Update password
              </button>
            </div>

            <hr className="border-gray-100" />

            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">
                  Multi-factor authentication
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Multi-factor authentication is currently disabled.
                </p>
              </div>
              <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-medium rounded-lg transition-colors">
                Enable MFA
              </button>
            </div>
          </div>
        )}

        {/* 3. SECCIÓN: NOTIFICATIONS */}
        {activeTab === "notifications" && (
          <div className="max-w-3xl space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Notifications
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Choose which emails you want to receive
              </p>
            </div>

            <hr className="border-gray-100" />

            <div className="space-y-6">
              {/* Option 1: Transactional */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {/* Switch Toggle Deshabilitado */}
                  <label className="relative inline-flex items-center cursor-not-allowed">
                    <input
                      type="checkbox"
                      checked
                      disabled
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-300 rounded-full peer peer-checked:bg-gray-400 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
                  </label>
                  <span className="text-sm font-medium text-gray-900">
                    Transactional
                  </span>
                  <span className="text-xs text-gray-400 font-normal">
                    (cannot be disabled)
                  </span>
                </div>
              </div>

              {/* Option 2: Marketing */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Switch Toggle Activo */}
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={marketingEmail}
                      onChange={(e) => setMarketingEmail(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-black"></div>
                  </label>
                  <span className="text-sm font-medium text-gray-900">
                    Marketing
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. SECCIÓN: ACTIVE SESSIONS */}
        {activeTab === "sessions" && (
          <div className="max-w-3xl space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Active Sessions
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                These are devices where you're currently logged in. You can
                revoke access to end a session.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 border-b border-gray-200 text-xs font-normal text-gray-500">
                  <tr>
                    <th className="py-3 px-4">Session</th>
                    <th className="py-3 px-4">IP Address</th>
                    <th className="py-3 px-4">Location</th>
                    <th className="py-3 px-4">Last used</th>
                    <th className="py-3 px-4 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-3.5 px-4">
                      <span className="font-medium text-gray-900 block">
                        Current Session
                      </span>
                      <span className="text-xs text-gray-400">
                        Signed in 9/21/2025
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs">
                      172.218.94.127
                    </td>
                    <td className="py-3.5 px-4">Vancouver</td>
                    <td className="py-3.5 px-4 text-xs">
                      <span className="block text-gray-700">just now</span>
                      <span className="text-gray-400">9/25/2025</span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button className="text-gray-400 hover:text-gray-600">
                        <EllipsisHorizontalIcon className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. SECCIÓN: SETTINGS / SIGN OUT */}
        {activeTab === "settings" && (
          <div className="max-w-3xl space-y-6">
            <h2 className="text-lg font-semibold text-gray-900">Settings</h2>

            <hr className="border-gray-100" />

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">Sign out</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  End your current session
                </p>
              </div>
              <button
                onClick={() => {
                  console.log("Cerrando sesión...");
                  // Aquí colocas tu función de Sign Out
                }}
                className="px-3.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-medium rounded-lg transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
