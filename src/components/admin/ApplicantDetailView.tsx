import { useState } from "react";
import { ArrowLeft, Check, X, Calendar, RotateCcw, UserCheck, MapPin, Video } from "lucide-react";

interface Applicant {
  id: string;
  name: string;
  email: string;
  phone: string;
  appliedDate: string;
  status: string;
  statusColor: string;
}

interface ApplicantDetailViewProps {
  applicant: Applicant;
  onBack: () => void;
  onStatusUpdate: (applicantId: string, newStatus: "APPLIED" | "INTERVIEW" | "EXAM" | "HIRED" | "REJECTED" | "RECONSIDERED") => void;
}

type TabType = "personal" | "educational" | "employment" | "trainings" | "certification";

export function ApplicantDetailView({ applicant, onBack, onStatusUpdate }: ApplicantDetailViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>("personal");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showInterviewSchedule, setShowInterviewSchedule] = useState(false);
  const [showExamSchedule, setShowExamSchedule] = useState(false);
  const [interviewType, setInterviewType] = useState<"online" | "facetoface">("online");
  const [actionType, setActionType] = useState<{
    status: "APPLIED" | "INTERVIEW" | "EXAM" | "HIRED" | "REJECTED" | "RECONSIDERED";
    label: string;
  } | null>(null);

  const handleAction = (status: "APPLIED" | "INTERVIEW" | "EXAM" | "HIRED" | "REJECTED" | "RECONSIDERED", label: string) => {
    // For interview approval, show the scheduling modal
    if (status === "INTERVIEW" && applicant.status.toUpperCase() === "APPLIED") {
      setShowInterviewSchedule(true);
      return;
    }
    
    // For exam approval, show the exam scheduling modal
    if (status === "EXAM" && applicant.status.toUpperCase() === "INTERVIEW") {
      setShowExamSchedule(true);
      return;
    }
    
    // For other actions, show confirmation
    setActionType({ status, label });
    setShowConfirmation(true);
  };

  const handleInterviewSchedule = () => {
    onStatusUpdate(applicant.id, "INTERVIEW");
    setShowInterviewSchedule(false);
  };

  const handleExamSchedule = () => {
    onStatusUpdate(applicant.id, "EXAM");
    setShowExamSchedule(false);
  };

  const confirmAction = () => {
    if (actionType) {
      onStatusUpdate(applicant.id, actionType.status);
      setShowConfirmation(false);
      setActionType(null);
    }
  };

  const cancelAction = () => {
    setShowConfirmation(false);
    setActionType(null);
  };

  const tabs = [
    { id: "personal" as TabType, label: "Personal Background" },
    { id: "educational" as TabType, label: "Educational Background" },
    { id: "employment" as TabType, label: "Employment Background" },
    { id: "trainings" as TabType, label: "Trainings & References" },
    { id: "certification" as TabType, label: "Certification" },
  ];

  // Get action buttons based on applicant status
  const getActionButtons = () => {
    const status = applicant.status.toUpperCase();
    
    if (status === "APPLIED") {
      return (
        <div className="space-y-3">
          <p className="font-['Arimo:Bold',sans-serif] text-base text-[#1d1912] mb-2">
            Actions
          </p>
          <button className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" onClick={() => handleAction("INTERVIEW", "Approved for Interview")}>
            <Check className="w-5 h-5" />
            Approved for Interview
          </button>
          <button className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" onClick={() => handleAction("REJECTED", "Reject Application")}>
            <X className="w-5 h-5" />
            Reject Application
          </button>
        </div>
      );
    } else if (status === "INTERVIEW") {
      return (
        <div className="space-y-3">
          <p className="font-['Arimo:Bold',sans-serif] text-base text-[#1d1912] mb-2">
            Actions
          </p>
          <button className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" onClick={() => handleAction("EXAM", "Approved for Examination")}>
            <Check className="w-5 h-5" />
            Approved for Examination
          </button>
          <button className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" onClick={() => handleAction("REJECTED", "Reject Application")}>
            <X className="w-5 h-5" />
            Reject Application
          </button>
        </div>
      );
    } else if (status === "EXAM") {
      return (
        <div className="space-y-3">
          <p className="font-['Arimo:Bold',sans-serif] text-base text-[#1d1912] mb-2">
            Actions
          </p>
          <button className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" onClick={() => handleAction("HIRED", "Hire")}>
            <UserCheck className="w-5 h-5" />
            Hire
          </button>
          <button className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" onClick={() => handleAction("REJECTED", "Reject Application")}>
            <X className="w-5 h-5" />
            Reject Application
          </button>
        </div>
      );
    } else if (status === "REJECTED") {
      return (
        <div className="space-y-3">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-3">
            <div className="flex items-center justify-center gap-2 text-red-600 mb-2">
              <X className="w-5 h-5" />
              <p className="font-['Arimo:Bold',sans-serif] text-sm">This application has been rejected</p>
            </div>
            <p className="font-['Arimo:Italic',sans-serif] italic text-xs text-red-600/80 text-center">
              You can reconsider this applicant if needed
            </p>
          </div>
          <p className="font-['Arimo:Bold',sans-serif] text-base text-[#1d1912] mb-2">
            Actions
          </p>
          <button className="w-full flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" onClick={() => handleAction("RECONSIDERED", "Reconsider Applicant")}>
            <RotateCcw className="w-5 h-5" />
            Reconsider Applicant
          </button>
        </div>
      );
    } else if (status === "RECONSIDERED") {
      return (
        <div className="space-y-3">
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-3">
            <div className="flex items-center justify-center gap-2 text-orange-600 mb-2">
              <RotateCcw className="w-5 h-5" />
              <p className="font-['Arimo:Bold',sans-serif] text-sm">This applicant is being reconsidered</p>
            </div>
            <p className="font-['Arimo:Italic',sans-serif] italic text-xs text-orange-600/80 text-center">
              Please take action below
            </p>
          </div>
          <p className="font-['Arimo:Bold',sans-serif] text-base text-[#1d1912] mb-2">
            Actions
          </p>
          <button className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" onClick={() => handleAction("INTERVIEW", "Schedule Interview")}>
            <Calendar className="w-5 h-5" />
            Schedule Interview
          </button>
          <button className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" onClick={() => handleAction("REJECTED", "Reject Application")}>
            <X className="w-5 h-5" />
            Reject Application
          </button>
        </div>
      );
    } else if (status === "HIRED") {
      return (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center justify-center gap-2 text-green-600 mb-2">
            <UserCheck className="w-6 h-6" />
            <p className="font-['Arimo:Bold',sans-serif] text-lg">This applicant has been hired</p>
          </div>
          <p className="font-['Arimo:Italic',sans-serif] italic text-sm text-green-600/80 text-center">
            Congratulations on the successful hire!
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-[#1d1912] rounded-xl font-['Arimo:Bold',sans-serif] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Applicants
          </button>
          
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="font-['Arimo:Bold',sans-serif] text-2xl text-[#1d1912]">
                {applicant.name}
              </p>
              <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/70">
                {applicant.id} • Applied on {applicant.appliedDate}
              </p>
            </div>
            <span
              className={`px-4 py-2 rounded-full text-sm font-['Arimo:Bold',sans-serif] border ${applicant.statusColor}`}
            >
              {applicant.status}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="col-span-2">
          {/* Tabs */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="flex border-b border-gray-200 bg-gray-50">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 px-4 py-4 font-['Arimo:Regular',sans-serif] font-semibold text-sm transition-all relative ${
                      isActive
                        ? "text-[#d2a63c] bg-white"
                        : "text-[#1d1912]/50 hover:text-[#1d1912]/80 hover:bg-gray-100"
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#d2a63c]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div className="p-8">
              {activeTab === "personal" && <PersonalBackgroundTab />}
              {activeTab === "educational" && <EducationalBackgroundTab />}
              {activeTab === "employment" && <EmploymentBackgroundTab />}
              {activeTab === "trainings" && <TrainingsReferencesTab />}
              {activeTab === "certification" && <CertificationTab />}
            </div>
          </div>
        </div>

        {/* Sidebar - Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            {getActionButtons()}
          </div>

          {/* Quick Info */}
          <div className="bg-gradient-to-br from-[#f3f3e6] to-white rounded-2xl p-6 border border-[#d2a63c] shadow-sm">
            <p className="font-['Arimo:Bold',sans-serif] text-base text-[#1d1912] mb-4">
              Quick Information
            </p>
            <div className="space-y-3">
              <div>
                <p className="font-['Arimo:Regular',sans-serif] text-xs text-[#1d1912]/60">Email</p>
                <p className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mt-1">{applicant.email}</p>
              </div>
              <div>
                <p className="font-['Arimo:Regular',sans-serif] text-xs text-[#1d1912]/60">Phone</p>
                <p className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mt-1">{applicant.phone}</p>
              </div>
              <div>
                <p className="font-['Arimo:Regular',sans-serif] text-xs text-[#1d1912]/60">Applied Date</p>
                <p className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mt-1">{applicant.appliedDate}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && actionType && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full mx-4 pointer-events-auto border-2 border-[#d2a63c]">
            <p className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mb-4">
              Confirm Action
            </p>
            <p className="font-['Arimo:Regular',sans-serif] text-base text-[#1d1912]/70 mb-6">
              Are you sure you want to <span className="font-bold text-[#1d1912]">{actionType.label.toLowerCase()}</span> for <span className="font-bold text-[#d2a63c]">{applicant.name}</span>?
            </p>
            <div className="flex items-center gap-3 justify-end">
              <button className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-[#1d1912] rounded-xl font-['Arimo:Bold',sans-serif] transition-colors" onClick={cancelAction}>
                Cancel
              </button>
              <button className="px-6 py-2.5 bg-[#d2a63c] hover:bg-[#bb9325] text-white rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" onClick={confirmAction}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interview Schedule Modal */}
      {showInterviewSchedule && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-lg w-full mx-4 pointer-events-auto border-2 border-[#d2a63c]">
            <p className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mb-2">
              Schedule Interview
            </p>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/70 mb-6">
              for <span className="font-bold text-[#d2a63c]">{applicant.name}</span>
            </p>
            
            {/* Interview Type Selection */}
            <div className="mb-6">
              <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-3 block">
                Interview Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setInterviewType("online")}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-all border-2 ${
                    interviewType === "online"
                      ? "bg-blue-50 border-blue-500 text-blue-700"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <Video className="w-5 h-5" />
                  Online
                </button>
                <button
                  onClick={() => setInterviewType("facetoface")}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-['Arimo:Bold',sans-serif] transition-all border-2 ${
                    interviewType === "facetoface"
                      ? "bg-green-50 border-green-500 text-green-700"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <MapPin className="w-5 h-5" />
                  Face-to-Face
                </button>
              </div>
            </div>

            {/* Date and Time */}
            <div className="mb-6">
              <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
                Date & Time
              </label>
              <input
                type="datetime-local"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-['Arimo:Regular',sans-serif] focus:border-[#d2a63c] focus:outline-none"
              />
            </div>

            {/* Conditional Fields */}
            {interviewType === "online" ? (
              <div className="mb-6">
                <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
                  Meeting Link
                </label>
                <input
                  type="url"
                  placeholder="https://meet.google.com/xxx-xxxx-xxx"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-['Arimo:Regular',sans-serif] focus:border-[#d2a63c] focus:outline-none"
                />
              </div>
            ) : (
              <div className="mb-6">
                <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
                  Interview Venue Address
                </label>
                <textarea
                  rows={3}
                  placeholder="Enter complete address..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-['Arimo:Regular',sans-serif] focus:border-[#d2a63c] focus:outline-none resize-none"
                />
              </div>
            )}

            <div className="flex items-center gap-3 justify-end">
              <button 
                className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-[#1d1912] rounded-xl font-['Arimo:Bold',sans-serif] transition-colors" 
                onClick={() => setShowInterviewSchedule(false)}
              >
                Cancel
              </button>
              <button 
                className="px-6 py-2.5 bg-[#d2a63c] hover:bg-[#bb9325] text-white rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" 
                onClick={handleInterviewSchedule}
              >
                Schedule Interview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exam Schedule Modal */}
      {showExamSchedule && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-lg w-full mx-4 pointer-events-auto border-2 border-[#d2a63c]">
            <p className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mb-2">
              Schedule Examination
            </p>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/70 mb-2">
              for <span className="font-bold text-[#d2a63c]">{applicant.name}</span>
            </p>
            <p className="font-['Arimo:Italic',sans-serif] italic text-xs text-[#1d1912]/60 mb-6 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              All examinations are conducted face-to-face
            </p>
            
            {/* Date and Time */}
            <div className="mb-6">
              <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
                Exam Date & Time
              </label>
              <input
                type="datetime-local"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-['Arimo:Regular',sans-serif] focus:border-[#d2a63c] focus:outline-none"
              />
            </div>

            {/* Exam Venue Address */}
            <div className="mb-6">
              <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
                Exam Venue Address
              </label>
              <textarea
                rows={3}
                placeholder="Enter complete address of exam venue..."
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-['Arimo:Regular',sans-serif] focus:border-[#d2a63c] focus:outline-none resize-none"
              />
            </div>

            {/* Room Number */}
            <div className="mb-6">
              <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
                Room Number (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., Conference Room A, 3rd Floor"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-['Arimo:Regular',sans-serif] focus:border-[#d2a63c] focus:outline-none"
              />
            </div>

            {/* Additional Notes */}
            <div className="mb-6">
              <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
                Additional Notes (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="e.g., Please bring a valid ID and arrive 15 minutes early"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-['Arimo:Regular',sans-serif] focus:border-[#d2a63c] focus:outline-none resize-none"
              />
            </div>

            <div className="flex items-center gap-3 justify-end">
              <button 
                className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-[#1d1912] rounded-xl font-['Arimo:Bold',sans-serif] transition-colors" 
                onClick={() => setShowExamSchedule(false)}
              >
                Cancel
              </button>
              <button 
                className="px-6 py-2.5 bg-[#d2a63c] hover:bg-[#bb9325] text-white rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm" 
                onClick={handleExamSchedule}
              >
                Schedule Exam
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PersonalBackgroundTab() {
  const data = {
    firstName: "Juan",
    middleName: "Miguel",
    lastName: "Dela Cruz",
    age: "21",
    birthPlace: "Manila, Philippines",
    gender: "Male",
    birthDate: "06-15-1984",
    citizenship: "Filipino",
    civilStatus: "Single",
    presentAddress: "123 Sample St, Brgy. Santa Maria, Manila, Philippines",
    provincialAddress: "456 Province Road, Laguna",
    contactNo: "+63 912 345 6789",
    height: "175 cm",
    weight: "70 kg",
    email: "juan.delacruz@email.com",
    religion: "Catholic",
    facebookName: "Juan Dela Cruz",
    dialects: "Tagalog, English",
    sssNo: "34-1234567-8",
    philhealthNo: "12-345678901-2",
    tinNo: "123-456-789-000",
    pagibigNo: "1234-5678-9012",
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912] mb-4 pb-2 border-b border-gray-200">
          Basic Information
        </h3>
        <div className="grid grid-cols-3 gap-6">
          {Object.entries({
            "First Name": data.firstName,
            "Middle Name": data.middleName,
            "Last Name": data.lastName,
            "Age": data.age,
            "Birth Place": data.birthPlace,
            "Gender": data.gender,
            "Birth Date": data.birthDate,
            "Citizenship": data.citizenship,
            "Civil Status": data.civilStatus,
          }).map(([label, value]) => (
            <div key={label} className="bg-gray-50 rounded-lg p-3">
              <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                {label}
              </label>
              <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912] mb-4 pb-2 border-b border-gray-200">
          Address Information
        </h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
              Present Address
            </label>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-2">
              {data.presentAddress}
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
              Provincial Address
            </label>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-2">
              {data.provincialAddress}
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912] mb-4 pb-2 border-b border-gray-200">
          Contact & Physical Details
        </h3>
        <div className="grid grid-cols-3 gap-6">
          {Object.entries({
            "Contact No": data.contactNo,
            "Height": data.height,
            "Weight": data.weight,
            "Email": data.email,
            "Religion": data.religion,
            "Dialects/Languages": data.dialects,
          }).map(([label, value]) => (
            <div key={label} className="bg-gray-50 rounded-lg p-3">
              <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                {label}
              </label>
              <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912] mb-4 pb-2 border-b border-gray-200">
          Government IDs
        </h3>
        <div className="grid grid-cols-2 gap-6">
          {Object.entries({
            "SSS No.": data.sssNo,
            "PhilHealth No.": data.philhealthNo,
            "TIN": data.tinNo,
            "Pag-IBIG No.": data.pagibigNo,
          }).map(([label, value]) => (
            <div key={label} className="bg-gray-50 rounded-lg p-3">
              <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                {label}
              </label>
              <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EducationalBackgroundTab() {
  const educationalData = [
    {
      level: "Elementary",
      schoolName: "Manila Elementary School",
      schoolAddress: "123 Education St, Manila",
      fromYear: "1996",
      toYear: "2002",
      highestGrade: "Grade 6",
    },
    {
      level: "High School",
      schoolName: "Manila Science High School",
      schoolAddress: "456 Academic Ave, Manila",
      fromYear: "2002",
      toYear: "2006",
      highestGrade: "4th Year",
    },
    {
      level: "College",
      schoolName: "University of the Philippines",
      schoolAddress: "Diliman, Quezon City",
      fromYear: "2006",
      toYear: "2010",
      highestGrade: "Bachelor's Degree in Business Administration",
    },
    {
      level: "Vocational",
      schoolName: "TESDA Technical Institute",
      schoolAddress: "Taguig City",
      fromYear: "2010",
      toYear: "2011",
      highestGrade: "Security Services NC II",
    },
  ];

  return (
    <div className="space-y-6">
      <h3 className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mb-4 pb-2 border-b border-gray-200">
        Educational Background
      </h3>
      
      <div className="space-y-4">
        {educationalData.map((edu, index) => (
          <div key={index} className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-6 border border-blue-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <h4 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912]">
                {edu.level}
              </h4>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-['Arimo:Bold',sans-serif]">
                {edu.fromYear} - {edu.toYear}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                  School Name
                </label>
                <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                  {edu.schoolName}
                </p>
              </div>
              <div>
                <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                  School Address
                </label>
                <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                  {edu.schoolAddress}
                </p>
              </div>
            </div>
            
            <div className="mt-3">
              <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                Highest Grade/Year Completed
              </label>
              <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                {edu.highestGrade}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmploymentBackgroundTab() {
  const employmentData = [
    {
      company: "ABC Security Services Inc.",
      position: "Security Guard",
      address: "Makati City, Metro Manila",
      fromDate: "01-2018",
      toDate: "12-2020",
      contactPerson: "Mr. Roberto Santos",
      contactNumber: "+63 917 123 4567",
      detachmentName: "Main Office Security",
      reasonForLeaving: "Seeking better opportunities",
    },
    {
      company: "XYZ Mall Corporation",
      position: "Senior Security Officer",
      address: "Quezon City, Metro Manila",
      fromDate: "01-2021",
      toDate: "Present",
      contactPerson: "Ms. Maria Garcia",
      contactNumber: "+63 928 765 4321",
      detachmentName: "Shopping Mall Main Entrance",
      reasonForLeaving: "N/A",
    },
  ];

  return (
    <div className="space-y-6">
      <h3 className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mb-4 pb-2 border-b border-gray-200">
        Employment Background
      </h3>
      
      <div className="space-y-4">
        {employmentData.map((job, index) => (
          <div key={index} className="bg-gradient-to-r from-green-50 to-white rounded-xl p-6 border border-green-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912]">
                  {job.position}
                </h4>
                <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/70 mt-1">
                  {job.company}
                </p>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-['Arimo:Bold',sans-serif]">
                {job.fromDate} - {job.toDate}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                  Address
                </label>
                <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                  {job.address}
                </p>
              </div>
              <div>
                <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                  Detachment Name
                </label>
                <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                  {job.detachmentName}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                  Contact Person
                </label>
                <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                  {job.contactPerson}
                </p>
              </div>
              <div>
                <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                  Contact Number
                </label>
                <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                  {job.contactNumber}
                </p>
              </div>
            </div>
            
            <div>
              <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                Reason for Leaving
              </label>
              <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                {job.reasonForLeaving}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrainingsReferencesTab() {
  const trainingsData = [
    {
      title: "Basic Security Training",
      institution: "TESDA",
      date: "March 2017",
      duration: "1 Month",
    },
    {
      title: "First Aid and CPR Certification",
      institution: "Philippine Red Cross",
      date: "June 2018",
      duration: "2 Weeks",
    },
    {
      title: "Fire Safety and Emergency Response",
      institution: "Bureau of Fire Protection",
      date: "September 2019",
      duration: "1 Week",
    },
  ];

  const referencesData = [
    {
      name: "Pedro Santos",
      position: "Security Manager",
      company: "ABC Security Services Inc.",
      contactNo: "+63 917 123 4567",
    },
    {
      name: "Maria Garcia",
      position: "Operations Supervisor",
      company: "XYZ Mall Corporation",
      contactNo: "+63 928 765 4321",
    },
    {
      name: "Roberto Flores",
      position: "HR Director",
      company: "DEF Corporation",
      contactNo: "+63 939 456 7890",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Trainings Section */}
      <div>
        <h3 className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mb-4 pb-2 border-b border-gray-200">
          Training & Seminars
        </h3>
        
        <div className="space-y-3">
          {trainingsData.map((training, index) => (
            <div key={index} className="bg-gradient-to-r from-purple-50 to-white rounded-xl p-5 border border-purple-200 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-['Arimo:Bold',sans-serif] text-base text-[#1d1912]">
                  {training.title}
                </h4>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-['Arimo:Bold',sans-serif]">
                  {training.duration}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                    Institution
                  </label>
                  <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                    {training.institution}
                  </p>
                </div>
                <div>
                  <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                    Date Completed
                  </label>
                  <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                    {training.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* References Section */}
      <div>
        <h3 className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mb-4 pb-2 border-b border-gray-200">
          Character References
        </h3>
        
        <div className="space-y-3">
          {referencesData.map((reference, index) => (
            <div key={index} className="bg-gradient-to-r from-orange-50 to-white rounded-xl p-5 border border-orange-200 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-['Arimo:Bold',sans-serif] text-base text-[#1d1912]">
                    {reference.name}
                  </h4>
                  <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/70 mt-1">
                    {reference.position}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                    Company
                  </label>
                  <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                    {reference.company}
                  </p>
                </div>
                <div>
                  <label className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
                    Contact Number
                  </label>
                  <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] mt-1">
                    {reference.contactNo}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CertificationTab() {
  return (
    <div className="space-y-6">
      <h3 className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mb-4">
        Certification
      </h3>

      <div className="bg-[#f3f3e6] rounded-xl p-8 border-2 border-[#d2a63c]">
        <p className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912] mb-6">
          THIS IS TO CERTIFY THAT:
        </p>
        <ol className="list-decimal list-inside space-y-4 font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912] leading-relaxed">
          <li>I have furnished the above information and the same are true and correct to the best of my knowledge and belief.</li>
          <li>I authorized investigation to be conducted to verify on my given information.</li>
          <li>Any misrepresentation, omission or false information given is sufficient ground for rejection of my application or termination of employment if I am employed by the Agency.</li>
          <li>I hereby allow the record keeper of the Agency to furnish copies of my ID/SSS/ file to the client for whom I will be referred for possible posting.</li>
          <li>Upon separation from the agency due to resignation, termination of employment with unsettled/not aware or for any other reason: I hereby give my consent and allow the agency to provide information during the background checking based on the data reflected on my file/ by reason of employment to another company or agency.</li>
        </ol>
        <div className="mt-8 pt-6 border-t-2 border-[#d2a63c]">
          <p className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]/60 uppercase tracking-wide">
            Printed Name
          </p>
          <p className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mt-2">
            JUAN MIGUEL DELA CRUZ
          </p>
        </div>
      </div>
    </div>
  );
}