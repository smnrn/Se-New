import { useState } from "react";
import { LayoutDashboard, Users, Calendar, BarChart3, LogOut } from "lucide-react";
import shieldLogo from "figma:asset/7f3903323aa5c33f1926c704449e10e613df3397.png";
import { DashboardOverview } from "./DashboardOverview";
import { ApplicantsPage } from "./ApplicantsPage";
import { SchedulesPage } from "./SchedulesPage";
import { ReportsPage } from "./ReportsPage";

interface AdminDashboardProps {
  adminName: string;
  onLogout: () => void;
}

type Page = "dashboard" | "applicants" | "schedules" | "reports";

export function AdminDashboard({ adminName, onLogout }: AdminDashboardProps) {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  const menuItems = [
    { id: "dashboard" as Page, label: "Dashboard", icon: LayoutDashboard },
    { id: "applicants" as Page, label: "Applicants", icon: Users },
    { id: "schedules" as Page, label: "Schedules", icon: Calendar },
    { id: "reports" as Page, label: "Reports", icon: BarChart3 },
  ];

  return (
    <div className="flex h-screen bg-[#f3f3e6]">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-[#1d1912] to-[#2d2922] flex flex-col shadow-2xl">
        {/* Logo Section */}
        <div className="p-6 border-b border-[#d2a63c]/30">
          <div className="flex items-center gap-3">
            <img src={shieldLogo} alt="Logo" className="w-12 h-12" />
            <div>
              <p className="font-['Scada:Bold',sans-serif] text-[14px] text-white leading-tight">
                Jamila & Co. Security
              </p>
              <p className="font-['Scada:Bold',sans-serif] text-[12px] text-[#d2a63c] leading-tight">
                Services, Inc.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all ${
                  isActive
                    ? "bg-[#d2a63c] text-[#1d1912] shadow-lg"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-['Arimo:Bold',sans-serif] text-sm">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Admin Info & Logout */}
        <div className="p-4 border-t border-[#d2a63c]/30">
          <div className="bg-white/10 rounded-xl p-3 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#d2a63c] flex items-center justify-center">
                <span className="font-['Arimo:Bold',sans-serif] text-[#1d1912] text-sm">
                  HR
                </span>
              </div>
              <div>
                <p className="font-['Arimo:Bold',sans-serif] text-white text-xs">
                  {adminName}
                </p>
                <p className="font-['Arimo:Regular',sans-serif] text-[#d2a63c] text-xs">
                  Administrator
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-white hover:bg-red-600 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-['Arimo:Bold',sans-serif] text-sm">
              Logout
            </span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Page Content */}
        <div className="flex-1 overflow-auto p-8">
          {currentPage === "dashboard" && <DashboardOverview />}
          {currentPage === "applicants" && <ApplicantsPage />}
          {currentPage === "schedules" && <SchedulesPage />}
          {currentPage === "reports" && <ReportsPage />}
        </div>
      </div>
    </div>
  );
}