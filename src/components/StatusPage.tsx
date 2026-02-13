import { useState, useEffect } from "react";
import { LogOut, User, Calendar, Link, FileText, MapPin, CheckCircle, XCircle, Clock, Award, Home, Mail, Phone, Briefcase } from "lucide-react";
import shieldLogo from "figma:asset/7f3903323aa5c33f1926c704449e10e613df3397.png";
import { applicantStore, type Applicant } from "../store/applicantStore";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

interface StatusPageProps {
  applicantId: string;
  onBackToWelcome: () => void;
  userPhoto?: File | null;
}

interface ApplicationStep {
  stepNumber: number;
  title: string;
  status: "Accepted" | "Pending" | "Submitted" | "Rejected" | "Scheduled" | "Cancelled";
  message?: string;
  applicantName?: string;
  timestamp?: string;
  meetingLink?: string;
  meetingDateTime?: string;
  examNotes?: string;
  examDateTime?: string;
  examLocation?: string;
  examRoom?: string;
}

export function StatusPage({ applicantId, onBackToWelcome, userPhoto }: StatusPageProps) {
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [showReconsiderationDialog, setShowReconsiderationDialog] = useState(false);
  const [reconsiderationSubmitted, setReconsiderationSubmitted] = useState(false);
  const [applicant, setApplicant] = useState<Applicant | null>(null);

  // Fetch applicant data on mount
  useEffect(() => {
    const fetchApplicantData = async () => {
      try {
        const data = await applicantStore.fetchMyApplication();
        setApplicant(data);
      } catch (error) {
        console.error('Failed to fetch applicant data:', error);
      }
    };
    
    fetchApplicantData();
    
    // Subscribe to store updates
    const unsubscribe = applicantStore.subscribe(() => {
      fetchApplicantData();
    });
    
    return () => unsubscribe();
  }, [applicantId]);

  // Convert admin status to application steps
  const getSteps = (): ApplicationStep[] => {
    if (!applicant) {
      return [
        {
          stepNumber: 1,
          title: "APPLIED",
          status: "Pending",
          message: "Your application is being reviewed.",
        },
        {
          stepNumber: 2,
          title: "INTERVIEW",
          status: "Pending",
        },
        {
          stepNumber: 3,
          title: "EXAM",
          status: "Pending",
        },
        {
          stepNumber: 4,
          title: "HIRED",
          status: "Pending",
        }
      ];
    }

    const status = applicant.status;

    // Step 1 - APPLIED: Always accepted if they have an ID
    const step1: ApplicationStep = {
      stepNumber: 1,
      title: "APPLIED",
      status: "Accepted",
      message: "We have received and reviewed your application, you may now proceed to Step 2 for more details",
      applicantName: applicant.name,
      timestamp: new Date(applicant.appliedDate).toLocaleString('en-US', { 
        year: 'numeric',
        month: '2-digit', 
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true 
      })
    };

    // Step 2 - INTERVIEW
    let step2: ApplicationStep;
    if (status === "APPLIED") {
      step2 = {
        stepNumber: 2,
        title: "INTERVIEW",
        status: "Pending",
        message: "Waiting for interview schedule..."
      };
    } else if (status === "REJECTED") {
      step2 = {
        stepNumber: 2,
        title: "INTERVIEW",
        status: "Rejected",
        message: "We regret to inform you that your application was not selected to proceed to the interview stage."
      };
    } else {
      // INTERVIEW, EXAM, HIRED, or RECONSIDERED - interview was accepted
      step2 = {
        stepNumber: 2,
        title: "INTERVIEW",
        status: "Accepted",
        message: "Congratulations! You have passed the interview. Please proceed to the examination phase.",
        meetingLink: applicant.interviewDate ? "https://meet.google.com/abc-defg-hij" : undefined,
        meetingDateTime: applicant.interviewDate ? new Date(applicant.interviewDate).toLocaleString('en-US', { 
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true 
        }) : undefined
      };
    }

    // Step 3 - EXAM
    let step3: ApplicationStep;
    if (status === "APPLIED" || status === "INTERVIEW") {
      step3 = {
        stepNumber: 3,
        title: "EXAM",
        status: status === "INTERVIEW" ? "Scheduled" : "Pending",
        message: status === "INTERVIEW" ? "Your examination is scheduled. Please check details below." : "Waiting for examination schedule...",
        examDateTime: status === "INTERVIEW" && applicant.examDate ? new Date(applicant.examDate).toLocaleString('en-US', { 
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true 
        }) : undefined,
        examLocation: status === "INTERVIEW" ? "Main Office Building, 3rd Floor" : undefined,
        examRoom: status === "INTERVIEW" ? "Conference Room A" : undefined,
        examNotes: status === "INTERVIEW" ? "Please bring a valid ID and arrive 15 minutes early." : undefined
      };
    } else if (status === "EXAM" || status === "HIRED") {
      step3 = {
        stepNumber: 3,
        title: "EXAM",
        status: "Accepted",
        message: "Congratulations! You have passed the examination.",
        examDateTime: applicant.examDate ? new Date(applicant.examDate).toLocaleString('en-US', { 
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true 
        }) : undefined,
        examLocation: "Main Office Building, 3rd Floor",
        examRoom: "Conference Room A",
        examNotes: "Thank you for completing the examination."
      };
    } else if (status === "RECONSIDERED") {
      step3 = {
        stepNumber: 3,
        title: "EXAM",
        status: "Rejected",
        message: "Your exam results are under reconsideration. We will update you soon.",
        examDateTime: applicant.examDate ? new Date(applicant.examDate).toLocaleString('en-US', { 
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true 
        }) : undefined,
        examLocation: "Main Office Building, 3rd Floor",
        examRoom: "Conference Room A",
        examNotes: "Your reconsideration request is being reviewed by our HR team."
      };
    } else {
      // REJECTED after interview
      step3 = {
        stepNumber: 3,
        title: "EXAM",
        status: "Rejected",
        message: "We regret to inform you that you did not pass the examination. You may request reconsideration if you believe there was an error.",
        examDateTime: applicant.examDate ? new Date(applicant.examDate).toLocaleString('en-US', { 
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true 
        }) : undefined,
        examLocation: "Main Office Building, 3rd Floor",
        examRoom: "Conference Room A",
        examNotes: "Please bring a valid ID and arrive 15 minutes early."
      };
    }

    // Step 4 - HIRED
    let step4: ApplicationStep;
    if (status === "HIRED") {
      step4 = {
        stepNumber: 4,
        title: "HIRED",
        status: "Accepted",
        message: "Congratulations! Welcome to Jamila & Co. Security Services, Inc. Our HR team will contact you with onboarding details."
      };
    } else {
      step4 = {
        stepNumber: 4,
        title: "HIRED",
        status: "Pending"
      };
    }

    return [step1, step2, step3, step4];
  };

  const steps = getSteps();

  const getStatusColor = (status: string) => {
    if (status === "Accepted") {
      return "bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg";
    } else if (status === "Rejected") {
      return "bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-lg";
    } else if (status === "Scheduled") {
      return "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg";
    } else if (status === "Cancelled") {
      return "bg-gradient-to-r from-gray-400 to-gray-500 text-white shadow-lg";
    }
    return "bg-white text-gray-700 border-2 border-[#d2a63c]";
  };

  const getContainerColor = (status: string) => {
    if (status === "Accepted") {
      return "bg-white border border-emerald-300 hover:border-emerald-400 hover:shadow-lg";
    } else if (status === "Rejected") {
      return "bg-white border border-red-300 hover:border-red-400 hover:shadow-lg";
    } else if (status === "Cancelled") {
      return "bg-white border border-gray-300 hover:border-gray-400 hover:shadow-lg";
    }
    return "bg-white border border-[#d2a63c] hover:border-[#d2a63c]/80 hover:shadow-lg";
  };

  const getTextColor = (status: string) => {
    if (status === "Accepted") {
      return "text-emerald-700";
    } else if (status === "Rejected") {
      return "text-red-700";
    } else if (status === "Cancelled") {
      return "text-gray-600";
    }
    return "text-[#1d1912]";
  };

  const getStatusIcon = (status: string) => {
    if (status === "Accepted") {
      return <CheckCircle className="w-5 h-5" />;
    } else if (status === "Rejected") {
      return <XCircle className="w-5 h-5" />;
    } else if (status === "Scheduled") {
      return <Clock className="w-5 h-5" />;
    } else if (status === "Cancelled") {
      return <XCircle className="w-5 h-5" />;
    }
    return <Award className="w-5 h-5" />;
  };

  const getStepIcon = (stepNumber: number) => {
    const iconClass = "w-6 h-6";
    switch(stepNumber) {
      case 1: return <FileText className={iconClass} />;
      case 2: return <User className={iconClass} />;
      case 3: return <FileText className={iconClass} />;
      case 4: return <Award className={iconClass} />;
      default: return <CheckCircle className={iconClass} />;
    }
  };

  // Check if reconsideration button should appear
  const shouldShowReconsideration = () => {
    const interviewStep = steps.find(s => s.stepNumber === 2);
    const examStep = steps.find(s => s.stepNumber === 3);
    return interviewStep?.status === "Accepted" && examStep?.status === "Rejected" && !reconsiderationSubmitted;
  };

  const handleReconsiderationSubmit = async () => {
    try {
      if (applicant) {
        await applicantStore.requestReconsideration(applicant.id);
        setReconsiderationSubmitted(true);
        setShowReconsiderationDialog(false);
      }
    } catch (error) {
      console.error('Failed to submit reconsideration:', error);
      // You could show an error toast here
    }
  };

  const handleLogoutConfirm = () => {
    setShowLogoutDialog(false);
    onBackToWelcome(); // This will now go back to landing page
  };

  return (
    <div className="min-h-screen w-full bg-[#f3f3e6]">
      {/* Modern Header */}
      <div className="bg-gradient-to-r from-[#1d1912] to-[#2d2922] shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Company Name */}
            <div className="flex items-center gap-4">
              <img src={shieldLogo} alt="Logo" className="w-12 h-12" />
              <div>
                <p className="font-['Scada:Bold',sans-serif] text-[16px] text-white leading-tight">
                  Jamila & Co. Security
                </p>
                <p className="font-['Scada:Bold',sans-serif] text-[14px] text-[#d2a63c] leading-tight">
                  Services, Inc.
                </p>
              </div>
            </div>

            {/* User Info and Logout */}
            <div className="flex items-center gap-6">
              <div className="hidden sm:flex items-center gap-3 bg-white/10 px-4 py-2 rounded-xl">
                {userPhoto ? (
                  <img 
                    src={URL.createObjectURL(userPhoto)} 
                    alt="User Photo" 
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#d2a63c]"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d2a63c] to-[#c9a04c] flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
                <div>
                  <p className="font-['Arimo:Bold',sans-serif] text-xs text-[#d2a63c]">
                    Applicant ID
                  </p>
                  <p className="font-['Arimo:Bold',sans-serif] text-sm text-white">
                    {applicantId}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowLogoutDialog(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#d2a63c] hover:bg-[#bb9325] text-[#1d1912] transition-all font-['Arimo:Bold',sans-serif] shadow-lg"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Log Out Confirmation Dialog */}
      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent className="bg-white border-2 border-[#d2a63c] rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#1d1912] text-2xl font-['Arimo:Bold',sans-serif]">
              Confirm Logout
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[#1d1912]/70 font-['Arimo:Regular',sans-serif]">
              Are you sure you want to logout? You will be redirected to the home page.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-[#f3f3e6] text-[#1d1912] hover:bg-[#e8e8d8] border-[#d2a63c] rounded-xl font-['Arimo:Bold',sans-serif]">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleLogoutConfirm}
              className="bg-[#d2a63c] text-[#1d1912] hover:bg-[#bb9325] rounded-xl font-['Arimo:Bold',sans-serif]"
            >
              Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-2 border-[#d2a63c]">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="font-['Arimo:Bold',sans-serif] text-4xl text-[#1d1912] mb-2">
                Applicant's Portal
              </h1>
              <p className="font-['Arimo:Regular',sans-serif] text-base text-[#1d1912]/70">
                Track your application status and stay updated
              </p>
            </div>
            <div className="flex items-center gap-2 bg-gradient-to-r from-[#d2a63c] to-[#c9a04c] text-white px-6 py-3 rounded-xl shadow-lg">
              <Briefcase className="w-5 h-5" />
              <span className="font-['Arimo:Bold',sans-serif]">Security Guard Position</span>
            </div>
          </div>
        </div>

        {/* Application Timeline */}
        <div className="space-y-6 mb-8">
          {steps.map((step, index) => (
            <div
              key={step.stepNumber}
              className={`relative ${getContainerColor(step.status)} rounded-2xl shadow-md transition-all duration-300`}
            >
              {/* Step Number Badge */}
              <div className="absolute -top-4 -left-4 w-14 h-14 bg-gradient-to-br from-[#d2a63c] to-[#c9a04d] rounded-full flex items-center justify-center shadow-lg z-10 border-4 border-white">
                <span className="text-white font-['Arimo:Bold',sans-serif] text-xl">{step.stepNumber}</span>
              </div>

              <div className="p-6 sm:p-8 ml-6">
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${
                      step.status === 'Accepted' ? 'bg-emerald-100' :
                      step.status === 'Rejected' ? 'bg-red-100' :
                      step.status === 'Cancelled' ? 'bg-gray-100' :
                      'bg-[#f3f3e6]'
                    }`}>
                      <div className={getTextColor(step.status)}>
                        {getStepIcon(step.stepNumber)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-['Arimo:Bold',sans-serif] text-gray-500 uppercase tracking-wider mb-1">
                        Step {step.stepNumber}
                      </div>
                      <h2 className={`text-2xl font-['Arimo:Bold',sans-serif] ${getTextColor(step.status)}`}>
                        {step.title}
                      </h2>
                    </div>
                  </div>
                  
                  <div className={`flex items-center gap-2 px-5 py-2.5 rounded-full ${getStatusColor(step.status)} whitespace-nowrap`}>
                    {getStatusIcon(step.status)}
                    <span className="font-['Arimo:Bold',sans-serif] text-base">{step.status}</span>
                  </div>
                </div>

                {/* Details Section */}
                <div className="space-y-4">
                  {/* Name and Timestamp - Only show for Step 1 */}
                  {step.stepNumber === 1 && step.applicantName && (
                    <div className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border border-gray-200">
                      <div className="flex items-center gap-3 text-gray-700">
                        <User className="w-5 h-5 text-[#d2a63c]" />
                        <span className="font-['Arimo:Bold',sans-serif] text-base">{step.applicantName}</span>
                      </div>
                    </div>
                  )}
                  {step.stepNumber === 1 && step.timestamp && (
                    <div className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border border-gray-200">
                      <div className="flex items-center gap-3 text-gray-700">
                        <Calendar className="w-5 h-5 text-[#d2a63c]" />
                        <span className="font-['Arimo:Regular',sans-serif] text-base">{step.timestamp}</span>
                      </div>
                    </div>
                  )}

                  {/* Message box */}
                  {step.message && (
                    <div className={`rounded-xl p-5 ${
                      step.status === 'Accepted' ? 'bg-emerald-50 border-2 border-emerald-200' :
                      step.status === 'Rejected' ? 'bg-red-50 border-2 border-red-200' :
                      'bg-[#fef9ec] border-2 border-[#d2a63c]/30'
                    }`}>
                      <p className={`font-['Arimo:Regular',sans-serif] text-base leading-relaxed ${
                        step.status === 'Accepted' ? 'text-emerald-800' :
                        step.status === 'Rejected' ? 'text-red-800' :
                        'text-gray-800'
                      }`}>
                        {step.message}
                      </p>
                    </div>
                  )}

                  {/* Meeting Link and Date/Time for Interview */}
                  {step.meetingLink && (
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200 space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Link className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-['Arimo:Bold',sans-serif] text-gray-700 mb-2">Meeting Link</div>
                          <a 
                            href={step.meetingLink} 
                            className="text-blue-600 hover:text-blue-700 underline break-all font-['Arimo:Regular',sans-serif]" 
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            {step.meetingLink}
                          </a>
                        </div>
                      </div>
                      {step.meetingDateTime && (
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Calendar className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="font-['Arimo:Bold',sans-serif] text-gray-700 mb-2">Scheduled Date & Time</div>
                            <div className="font-['Arimo:Regular',sans-serif] text-gray-800">{step.meetingDateTime}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Exam Details */}
                  {(step.examLocation || step.examRoom || step.examDateTime || step.examNotes) && (
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200 space-y-4">
                      {step.examDateTime && (
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Calendar className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="font-['Arimo:Bold',sans-serif] text-gray-700 mb-2">Exam Date & Time</div>
                            <div className="font-['Arimo:Regular',sans-serif] text-gray-800">{step.examDateTime}</div>
                          </div>
                        </div>
                      )}
                      {step.examLocation && (
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="font-['Arimo:Bold',sans-serif] text-gray-700 mb-2">Location</div>
                            <div className="font-['Arimo:Regular',sans-serif] text-gray-800">{step.examLocation}</div>
                          </div>
                        </div>
                      )}
                      {step.examRoom && (
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <FileText className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="font-['Arimo:Bold',sans-serif] text-gray-700 mb-2">Room Number</div>
                            <div className="font-['Arimo:Regular',sans-serif] text-gray-800">{step.examRoom}</div>
                          </div>
                        </div>
                      )}
                      {step.examNotes && (
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-violet-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <FileText className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="font-['Arimo:Bold',sans-serif] text-gray-700 mb-2">Examination Notes</div>
                            <div className="font-['Arimo:Regular',sans-serif] text-gray-800 whitespace-pre-line">{step.examNotes}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Connecting Line for non-last items */}
              {index < steps.length - 1 && (
                <div className="absolute left-5 -bottom-6 w-1 h-6 bg-gradient-to-b from-[#d2a63c] to-transparent z-0 rounded-full" />
              )}
            </div>
          ))}
        </div>

        {/* Reconsideration Button */}
        {shouldShowReconsideration() && (
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-orange-200 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-['Arimo:Bold',sans-serif] text-[#1d1912] text-lg mb-2">
                  Reconsideration Request
                </h3>
                <p className="font-['Arimo:Regular',sans-serif] text-gray-700 leading-relaxed mb-4">
                  You passed the interview but did not pass the exam. Would you like to request reconsideration?
                </p>
                <button
                  onClick={() => setShowReconsiderationDialog(true)}
                  className="bg-gradient-to-r from-[#d2a63c] to-[#c9a04d] hover:from-[#c39640] hover:to-[#b89043] text-white px-6 py-3 rounded-xl font-['Arimo:Bold',sans-serif] shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Request Reconsideration
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reconsideration Submitted Success Message */}
        {reconsiderationSubmitted && (
          <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl shadow-lg p-6 border-2 border-emerald-300 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-['Arimo:Bold',sans-serif] text-emerald-800 text-lg mb-2">
                  Reconsideration Request Submitted
                </h3>
                <p className="font-['Arimo:Regular',sans-serif] text-emerald-700 leading-relaxed">
                  Your reconsideration request has been successfully submitted. Our HR team will review your request and contact you within 3-5 business days.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Reconsideration Confirmation Dialog */}
        <AlertDialog open={showReconsiderationDialog} onOpenChange={setShowReconsiderationDialog}>
          <AlertDialogContent className="bg-white border-2 border-[#d2a63c] rounded-2xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-[#1d1912] text-2xl font-['Arimo:Bold',sans-serif]">
                Confirm Reconsideration Request
              </AlertDialogTitle>
              <AlertDialogDescription className="text-[#1d1912]/70 font-['Arimo:Regular',sans-serif]">
                Are you sure you want to request reconsideration? This will be reviewed by our team.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="bg-[#f3f3e6] text-[#1d1912] hover:bg-[#e8e8d8] border-[#d2a63c] rounded-xl font-['Arimo:Bold',sans-serif]">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleReconsiderationSubmit}
                className="bg-[#d2a63c] text-[#1d1912] hover:bg-[#bb9325] rounded-xl font-['Arimo:Bold',sans-serif]"
              >
                Request Reconsideration
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Contact & Support Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Stay Updated Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-blue-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-['Arimo:Bold',sans-serif] text-[#1d1912] text-lg mb-2">
                  Stay Updated
                </h3>
                <p className="font-['Arimo:Regular',sans-serif] text-gray-700 leading-relaxed">
                  We'll notify you via email when there are updates to your application status
                </p>
              </div>
            </div>
          </div>

          {/* Need Help Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-purple-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-['Arimo:Bold',sans-serif] text-[#1d1912] text-lg mb-2">
                  Need Help?
                </h3>
                <p className="font-['Arimo:Regular',sans-serif] text-gray-700 leading-relaxed">
                  Contact our HR team for any questions about your application
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}