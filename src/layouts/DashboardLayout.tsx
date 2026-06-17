import { Outlet } from "react-router-dom";
import Sidebar from "../components/shared/Sidebar/Sidebar";

function DashboardLayout() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <h1 className="font-semibold text-gray-800">NexaDash</h1>

          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">Admin</span>

            <div className="w-8 h-8 rounded-full bg-indigo-600"></div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
