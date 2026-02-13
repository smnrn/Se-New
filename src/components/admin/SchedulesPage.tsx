import { useState } from "react";
import { Search, Calendar, Clock, Check, Plus, Video } from "lucide-react";

type ScheduleType = "interview" | "exam";

interface Applicant {
  id: string;
  name: string;
  email: string;
  phone: string;
  timeSlot?: string;
}

const mockApplicants: Applicant[] = [
  {
    id: "APP001",
    name: "Juan Dela Cruz",
    email: "juan.delacruz@email.com",
    phone: "+63 912 345 6789",
  },
  {
    id: "APP002",
    name: "Maria Santos",
    email: "maria.santos@email.com",
    phone: "+63 923 456 7890",
  },
];

const scheduledInterviews = [
  {
    id: "APP002",
    name: "Maria Santos",
    date: "January 27, 2025",
    time: "09:00 AM",
    type: "Interview",
    link: "https://meet.google.com/abc-defg-hij",
  },
];

const scheduledExams = [
  {
    id: "APP003",
    name: "Pedro Reyes",
    date: "January 28, 2025",
    time: "10:00 AM",
    type: "Exam",
    link: "https://meet.google.com/xyz-abcd-efg",
  },
];

export function SchedulesPage() {
  const [activeTab, setActiveTab] = useState<"set" | "interview" | "exam">("set");
  const [scheduleType, setScheduleType] = useState<ScheduleType>("interview");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedApplicants, setSelectedApplicants] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState("2025-01-27");
  const [meetingLink, setMeetingLink] = useState("https://meet.google.com/xyz-demo-link");
  const [assignedTimes, setAssignedTimes] = useState<{ [key: string]: string }>({
    APP001: "09:00",
  });

  const toggleApplicant = (id: string) => {
    setSelectedApplicants((prev) =>
      prev.includes(id) ? prev.filter((appId) => appId !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    alert("Schedule confirmed! Email notifications will be sent to selected applicants.");
    setSelectedApplicants([]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-['Arimo:Bold',sans-serif] text-3xl text-[#1d1912]">
            Schedule Management
          </h1>
          <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mt-1">
            Manage interviews and examination schedules
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl p-2 border border-gray-200 shadow-sm">
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: "set" as const, label: "Set Schedule", icon: Plus },
            { id: "interview" as const, label: "Interviews", icon: Video },
            { id: "exam" as const, label: "Examinations", icon: Calendar },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-['Arimo:Regular',sans-serif] font-semibold text-sm transition-all ${
                  isActive
                    ? "bg-[#d2a63c] text-white shadow-sm"
                    : "text-[#1d1912] hover:bg-gray-50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "set" && (
        <div className="grid grid-cols-2 gap-6">
          {/* Left Column - Select Applicants */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912]">
                  Select Applicants
                </h2>
                <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mt-1">
                  Choose applicants to schedule
                </p>
              </div>
              <span className="font-['Arimo:Bold',sans-serif] text-sm text-[#d2a63c] bg-[#f3f3e6] px-3 py-1 rounded-full">
                {mockApplicants.length} Available
              </span>
            </div>

            {/* Schedule Type Selection */}
            <div className="mb-4">
              <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
                Schedule Type
              </label>
              <select
                value={scheduleType}
                onChange={(e) => setScheduleType(e.target.value as ScheduleType)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d2a63c] focus:border-transparent font-['Arimo:Regular',sans-serif] shadow-sm"
              >
                <option value="interview">Interview</option>
                <option value="exam">Examination</option>
              </select>
            </div>

            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#1d1912]/40 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by name or ID"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d2a63c] focus:border-transparent font-['Arimo:Regular',sans-serif] text-sm shadow-sm"
              />
            </div>

            {/* Applicants List */}
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {mockApplicants.map((applicant) => (
                <div
                  key={applicant.id}
                  onClick={() => toggleApplicant(applicant.id)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedApplicants.includes(applicant.id)
                      ? "border-[#d2a63c] bg-[#f3f3e6] shadow-sm"
                      : "border-gray-200 hover:border-[#d2a63c]/50 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                          {applicant.name}
                        </p>
                        <span className="font-['Arimo:Regular',sans-serif] text-xs text-[#d2a63c] bg-[#d2a63c]/10 px-2 py-0.5 rounded-full">
                          {applicant.id}
                        </span>
                      </div>
                      <p className="font-['Arimo:Regular',sans-serif] text-xs text-[#1d1912]/70">
                        {applicant.email}
                      </p>
                      <p className="font-['Arimo:Regular',sans-serif] text-xs text-[#1d1912]/70">
                        {applicant.phone}
                      </p>
                    </div>
                    {selectedApplicants.includes(applicant.id) && (
                      <div className="w-6 h-6 rounded-full bg-[#d2a63c] flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-[#f3f3e6] rounded-xl border border-[#d2a63c]">
              <p className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] text-center">
                {selectedApplicants.length} applicant(s) selected
              </p>
            </div>
          </div>

          {/* Right Column - Assign Times */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912]">
                  Assign Schedule
                </h2>
                <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mt-1">
                  Set date and time for each applicant
                </p>
              </div>
            </div>

            {/* Date Selection */}
            <div className="mb-6">
              <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#d2a63c]" />
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d2a63c] focus:border-transparent font-['Arimo:Regular',sans-serif] shadow-sm"
              />
            </div>

            {/* Meeting Link */}
            <div className="mb-6">
              <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 flex items-center gap-2">
                <Video className="w-4 h-4 text-[#d2a63c]" />
                {scheduleType === "interview" ? "Meeting Link (Required)" : "Google Forms Link (Required)"}
              </label>
              <input
                type="url"
                value={meetingLink}
                onChange={(e) => setMeetingLink(e.target.value)}
                placeholder={scheduleType === "interview" ? "https://meet.google.com/your-link" : "https://forms.google.com/your-form"}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d2a63c] focus:border-transparent font-['Arimo:Regular',sans-serif] text-sm shadow-sm"
              />
            </div>

            <p className="font-['Arimo:Italic',sans-serif] italic text-sm text-[#1d1912]/60 mb-4">
              Assign time for each selected applicant
            </p>

            {/* Assigned Times List */}
            <div className="space-y-3 max-h-[280px] overflow-y-auto mb-6">
              {selectedApplicants.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl border border-gray-200">
                  <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60">
                    No applicants selected yet
                  </p>
                </div>
              ) : (
                selectedApplicants.map((appId) => {
                  const applicant = mockApplicants.find((a) => a.id === appId);
                  if (!applicant) return null;

                  return (
                    <div
                      key={appId}
                      className="p-4 bg-gradient-to-r from-[#f3f3e6] to-white rounded-xl border border-[#d2a63c]"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                            {applicant.name}
                          </p>
                          <p className="font-['Arimo:Regular',sans-serif] text-xs text-[#1d1912]/60">
                            {applicant.id}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#d2a63c]" />
                          <input
                            type="time"
                            value={assignedTimes[appId] || "09:00"}
                            onChange={(e) =>
                              setAssignedTimes((prev) => ({
                                ...prev,
                                [appId]: e.target.value,
                              }))
                            }
                            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d2a63c] focus:border-transparent font-['Arimo:Regular',sans-serif] text-sm shadow-sm"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Confirm Button */}
            <div className="border-t border-gray-200 pt-6">
              <div className="bg-blue-50 rounded-xl p-4 mb-4 border border-blue-200">
                <p className="font-['Arimo:Bold',sans-serif] text-sm text-blue-900">
                  Ready to Confirm
                </p>
                <p className="font-['Arimo:Italic',sans-serif] italic text-xs text-blue-700 mt-1">
                  {selectedApplicants.length} applicant(s) will receive email notifications
                </p>
              </div>
              <button
                onClick={handleConfirm}
                disabled={selectedApplicants.length === 0}
                className="w-full bg-[#d2a63c] hover:bg-[#bb9325] disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                Confirm Schedule
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === "interview" && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          <h2 className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mb-6">
            Scheduled Interviews
          </h2>
          <div className="space-y-4">
            {scheduledInterviews.map((schedule) => (
              <div key={schedule.id} className="bg-gradient-to-r from-purple-50 to-white rounded-xl p-6 border border-purple-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912]">
                        {schedule.name}
                      </p>
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-['Arimo:Bold',sans-serif]">
                        {schedule.id}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-[#1d1912]/70">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-purple-600" />
                        <span className="font-['Arimo:Regular',sans-serif]">{schedule.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-purple-600" />
                        <span className="font-['Arimo:Regular',sans-serif]">{schedule.time}</span>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Video className="w-4 h-4 text-purple-600" />
                      <a href={schedule.link} target="_blank" rel="noopener noreferrer" className="font-['Arimo:Regular',sans-serif] text-sm text-purple-600 hover:underline">
                        {schedule.link}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "exam" && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          <h2 className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mb-6">
            Scheduled Examinations
          </h2>
          <div className="space-y-4">
            {scheduledExams.map((schedule) => (
              <div key={schedule.id} className="bg-gradient-to-r from-orange-50 to-white rounded-xl p-6 border border-orange-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912]">
                        {schedule.name}
                      </p>
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-['Arimo:Bold',sans-serif]">
                        {schedule.id}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-[#1d1912]/70">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-orange-600" />
                        <span className="font-['Arimo:Regular',sans-serif]">{schedule.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-orange-600" />
                        <span className="font-['Arimo:Regular',sans-serif]">{schedule.time}</span>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Video className="w-4 h-4 text-orange-600" />
                      <a href={schedule.link} target="_blank" rel="noopener noreferrer" className="font-['Arimo:Regular',sans-serif] text-sm text-orange-600 hover:underline">
                        {schedule.link}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}