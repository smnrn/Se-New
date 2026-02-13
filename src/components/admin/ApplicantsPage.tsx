import { useState, useEffect } from "react";
import { Search, Filter, Users, Calendar, FileCheck, UserCheck, XCircle, Clock, Mail, Phone, Eye, Download } from "lucide-react";
import { ApplicantDetailView } from "./ApplicantDetailView";
import { applicantStore, type Applicant } from "../../store/applicantStore";
import { getStatusCounts, getStatusColor, formatDate } from "./mockData";

type ApplicantStatus = "all" | "applied" | "interview" | "exam" | "hired" | "rejected" | "reconsidered";

const statusTabs = [
  { id: "all" as ApplicantStatus, label: "All Applicants", color: "gray" },
  { id: "applied" as ApplicantStatus, label: "Applied", color: "blue" },
  { id: "interview" as ApplicantStatus, label: "Interview", color: "purple" },
  { id: "exam" as ApplicantStatus, label: "Exam", color: "orange" },
  { id: "hired" as ApplicantStatus, label: "Hired", color: "green" },
  { id: "rejected" as ApplicantStatus, label: "Rejected", color: "red" },
  { id: "reconsidered" as ApplicantStatus, label: "Reconsidered", color: "cyan" },
];

export function ApplicantsPage() {
  const [activeTab, setActiveTab] = useState<ApplicantStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [applicantsData, setApplicantsData] = useState<Applicant[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await applicantStore.getApplicants();
      setApplicantsData(data);
    };
    fetchData();
  }, []);

  const statusCounts = getStatusCounts(applicantsData);

  const handleStatusUpdate = (applicantId: string, newStatus: "APPLIED" | "INTERVIEW" | "EXAM" | "HIRED" | "REJECTED" | "RECONSIDERED") => {
    setApplicantsData(prevData =>
      prevData.map(applicant =>
        applicant.id === applicantId
          ? { ...applicant, status: newStatus, statusColor: getStatusColor(newStatus) }
          : applicant
      )
    );
    
    // Update the selected applicant if it's the one being updated
    if (selectedApplicant?.id === applicantId) {
      setSelectedApplicant(prev => prev ? { ...prev, status: newStatus, statusColor: getStatusColor(newStatus) } : null);
    }
  };

  const filteredApplicants = applicantsData.filter((applicant) => {
    const matchesSearch =
      applicant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      applicant.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      applicant.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      applicant.phone.includes(searchQuery);
    const matchesTab =
      activeTab === "all" || applicant.status.toLowerCase() === activeTab;
    return matchesSearch && matchesTab;
  });

  if (selectedApplicant) {
    return (
      <ApplicantDetailView
        applicant={selectedApplicant}
        onBack={() => setSelectedApplicant(null)}
        onStatusUpdate={handleStatusUpdate}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-['Arimo:Bold',sans-serif] text-3xl text-[#1d1912]">
            Applicants Management
          </h1>
          <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mt-1">
            Manage and review all job applications
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#d2a63c] hover:bg-[#bb9325] text-white rounded-lg font-['Arimo:Bold',sans-serif] transition-colors shadow-sm">
          <Download className="w-4 h-4" />
          Export All
        </button>
      </div>

      {/* Status Tabs */}
      <div className="bg-white rounded-2xl p-2 border border-gray-200 shadow-sm">
        <div className="grid grid-cols-7 gap-2">
          {statusTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const count = statusCounts[tab.id];
            const colorClasses = {
              gray: isActive ? "bg-gray-100 border-gray-300" : "hover:bg-gray-50",
              blue: isActive ? "bg-blue-100 border-blue-300" : "hover:bg-blue-50",
              purple: isActive ? "bg-purple-100 border-purple-300" : "hover:bg-purple-50",
              orange: isActive ? "bg-orange-100 border-orange-300" : "hover:bg-orange-50",
              green: isActive ? "bg-green-100 border-green-300" : "hover:bg-green-50",
              red: isActive ? "bg-red-100 border-red-300" : "hover:bg-red-50",
              cyan: isActive ? "bg-cyan-100 border-cyan-300" : "hover:bg-cyan-50",
            };
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 rounded-xl font-['Arimo:Regular',sans-serif] font-semibold text-sm transition-all border ${
                  isActive ? colorClasses[tab.color as keyof typeof colorClasses] + " shadow-sm" : colorClasses[tab.color as keyof typeof colorClasses] + " border-transparent"
                }`}
              >
                <div className="text-[#1d1912]">{tab.label}</div>
                <div className={`text-xs mt-1 ${isActive ? "text-[#1d1912]" : "text-[#1d1912]/60"}`}>
                  {count}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#1d1912]/40 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name, ID, email, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d2a63c] focus:border-transparent font-['Arimo:Regular',sans-serif] shadow-sm"
          />
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-['Arimo:Bold',sans-serif] text-sm shadow-sm">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {/* Applicants Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-[#f3f3e6] to-[#fef3c7] border-b border-gray-200">
                <th className="px-6 py-4 text-left font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                  Applicant ID
                </th>
                <th className="px-6 py-4 text-left font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                  Full Name
                </th>
                <th className="px-6 py-4 text-left font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                  Contact Information
                </th>
                <th className="px-6 py-4 text-left font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                  Position
                </th>
                <th className="px-6 py-4 text-left font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                  Applied Date
                </th>
                <th className="px-6 py-4 text-left font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                  Status
                </th>
                <th className="px-6 py-4 text-left font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredApplicants.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <p className="font-['Arimo:Regular',sans-serif] text-base text-[#1d1912]/60">
                      No applicants found matching your search criteria
                    </p>
                  </td>
                </tr>
              ) : (
                filteredApplicants.map((applicant) => (
                  <tr key={applicant.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-4 font-['Arimo:Bold',sans-serif] text-sm text-[#d2a63c]">
                      {applicant.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d2a63c] to-[#bb9325] flex items-center justify-center">
                          <span className="font-['Arimo:Bold',sans-serif] text-white text-sm">
                            {applicant.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </span>
                        </div>
                        <span className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                          {applicant.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-xs text-[#1d1912]/70">
                          <Mail className="w-3 h-3 text-[#d2a63c]" />
                          <span className="font-['Arimo:Regular',sans-serif]">{applicant.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-[#1d1912]/70">
                          <Phone className="w-3 h-3 text-[#d2a63c]" />
                          <span className="font-['Arimo:Regular',sans-serif]">{applicant.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]">
                      {applicant.position || "Security Guard"}
                    </td>
                    <td className="px-6 py-4 font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]">
                      {formatDate(applicant.appliedDate)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-['Arimo:Bold',sans-serif] border ${getStatusColor(applicant.status)}`}
                      >
                        {applicant.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setSelectedApplicant(applicant)}
                          className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4 text-blue-600" />
                        </button>
                        <button
                          className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                          title="Download Application"
                        >
                          <Download className="w-4 h-4 text-green-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-t border-gray-200">
          <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/70">
            Showing <span className="font-bold text-[#1d1912]">1-{filteredApplicants.length}</span> of <span className="font-bold text-[#1d1912]">{applicantsData.length}</span> applicants
          </p>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg font-['Arimo:Regular',sans-serif] text-sm hover:bg-white transition-colors">
              Previous
            </button>
            <button className="px-4 py-2 bg-[#d2a63c] text-white rounded-lg font-['Arimo:Bold',sans-serif] text-sm shadow-sm">
              1
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg font-['Arimo:Regular',sans-serif] text-sm hover:bg-white transition-colors">
              2
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg font-['Arimo:Regular',sans-serif] text-sm hover:bg-white transition-colors">
              3
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg font-['Arimo:Regular',sans-serif] text-sm hover:bg-white transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}