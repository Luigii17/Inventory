"use client";

import Sidebar from "../components/sidebar";
import { getCurrentUser } from "../lib/auth";
import AccountSettingsUI from "../components/account-settings";

export default function SettingsPage() {
  // Con Stack puedes obtener el usuario en el cliente con useUser()
  const user = getCurrentUser();

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/settings" />
      <main className="ml-64 p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
              <p className="text-sm text-gray-500">
                Manage your account settings and preferences.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-6xl">
          <AccountSettingsUI userEmail={user?.email} />
        </div>
      </main>
    </div>
  );
}
