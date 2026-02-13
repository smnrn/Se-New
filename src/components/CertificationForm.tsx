import { useState } from "react";
import { ProgressStepper } from "./ProgressStepper";
import { ArrowLeft, FileCheck } from "lucide-react";
import { CertificationData } from "../App";
import { SampleGuideModal } from "./SampleGuideModal";

interface CertificationFormProps {
  onBack: () => void;
  onStepClick?: (step: number) => void;
  maxPageReached?: number;
  onBackToWelcome: () => void;
  onBackToLanding: () => void;
  data: CertificationData;
  setData: (data: CertificationData) => void;
}

export function CertificationForm({ onBack, onStepClick, maxPageReached, onBackToWelcome, onBackToLanding, data, setData }: CertificationFormProps) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showThankYouModal, setShowThankYouModal] = useState(false);
  const [printedName, setPrintedName] = useState("");
  const [submittedCredentials, setSubmittedCredentials] = useState<{ username: string, password: string } | null>(null);

  // Validation function
  const isFormValid = () => {
    // Check if signature/printed name is provided
    return printedName.trim() !== "";
  };

  const handleSubmit = () => {
    // Show confirmation modal
    setShowConfirmModal(true);
  };

  const handleConfirmSubmit = async () => {
    try {
      setShowConfirmModal(false);
      
      // Get application ID from localStorage or context
      const applicationId = localStorage.getItem('currentApplicationId');
      
      if (!applicationId) {
        console.error('No application ID found');
        return;
      }

      // Submit application using centralized API
      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
      const response = await fetch(`${API_URL}/api/applications/${applicationId}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        }
      });

      const result = await response.json();

      if (response.ok && result.credentials) {
        // Update form data
        setData({ ...data, certify: true, signature: printedName });
        
        // Set credentials from backend response
        setSubmittedCredentials({
          username: result.credentials.username,
          password: result.credentials.password
        });
        
        // Show thank you modal
        setShowThankYouModal(true);
      } else {
        console.error('Submission failed:', result.message);
        // You could show an error modal here
        alert('Failed to submit application: ' + (result.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Submit error:', error);
      alert('Failed to submit application. Please ensure the backend server is running.');
    }
  };

  const handleCancelSubmit = () => {
    setShowConfirmModal(false);
  };

  const handleCloseThankYouModal = () => {
    setShowThankYouModal(false);
    // Redirect to Welcome page (Apply Here page) after closing the modal
    onBackToWelcome();
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPrintedName(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-6">
            {/* Go Back Button */}
            <button
              onClick={onBackToWelcome}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-gray-600 hover:bg-gray-50 transition-all shadow-sm border border-gray-200 hover:border-[#d2a63c]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Home</span>
            </button>

            {/* Sample Guide Button */}
            <SampleGuideModal currentStep={5} />
          </div>

          {/* Progress Stepper */}
          <ProgressStepper currentStep={5} onStepClick={onStepClick} maxPageReached={maxPageReached} />
        </div>

        {/* Main Form Container */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-[#d2a63c] via-[#e0b451] to-[#d2a63c] px-8 py-6">
            <h1 className="text-2xl font-bold text-white text-center flex items-center justify-center gap-3">
              <FileCheck className="w-6 h-6" />
              Certification
            </h1>
            <p className="text-center text-white/90 mt-1 text-sm">Please review and certify your application</p>
          </div>

          {/* Form Content */}
          <div className="p-8">
            {/* Certification Statement */}
            <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-8 rounded-xl border border-[#d2a63c]/30 mb-8">
              <div className="prose max-w-none">
                <p className="text-[#1d1912] text-lg leading-relaxed mb-6">
                  I hereby certify that all the information provided in this application form is true and correct to the best of my knowledge. I understand that any false statement may result in the rejection of my application or termination of employment if discovered after hiring.
                </p>
                <p className="text-[#1d1912] text-lg leading-relaxed mb-6">
                  I authorize Jamila & Co. Security Services, Inc. to verify the information provided and to conduct background checks as necessary.
                </p>
                <p className="text-[#1d1912] text-lg leading-relaxed">
                  By providing my printed name below, I acknowledge that I have read and understood the above statements and agree to the terms.
                </p>
              </div>
            </div>

            {/* Signature Section */}
            <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30 mb-8">
              <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                Printed Name (Full Name) <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={printedName}
                onChange={handleNameChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
              />
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-6 border-t-2 border-gray-200">
              <button
                onClick={onBack}
                className="px-6 py-3 rounded-lg bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50 hover:border-[#d2a63c] transition-all font-semibold flex items-center gap-2 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>

              <button 
                onClick={handleSubmit}
                disabled={!isFormValid()}
                className="px-10 py-3 rounded-lg bg-gradient-to-r from-[#d2a63c] to-[#c9a04d] text-white hover:from-[#c39640] hover:to-[#b89043] disabled:bg-gray-300 disabled:cursor-not-allowed transition-all font-bold shadow-md hover:shadow-lg"
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center space-y-6">
              <div className="mx-auto w-16 h-16 bg-[#d2a63c]/10 rounded-full flex items-center justify-center">
                <FileCheck className="w-10 h-10 text-[#d2a63c]" />
              </div>
              
              <h2 className="text-[#1d1912] text-2xl font-bold">Confirm Submission</h2>
              
              <p className="text-[#1d1912] text-lg leading-relaxed">
                Are you sure you want to submit your application? Please make sure all information is correct before proceeding.
              </p>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={handleCancelSubmit}
                  className="flex-1 px-6 py-3 rounded-lg bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50 transition-all font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmSubmit}
                  className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-[#d2a63c] to-[#c9a04d] text-white hover:from-[#c39640] hover:to-[#b89043] transition-all font-bold shadow-md"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Thank You Modal */}
      {showThankYouModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl">
            <div className="text-center space-y-6">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <h2 className="text-[#1d1912] text-2xl font-bold">Application Submitted!</h2>
              
              <p className="text-[#1d1912] text-base leading-relaxed">
                Thank you for your application! We have received your submission and will review it shortly.
              </p>

              {/* Credentials Display */}
              {submittedCredentials && (
                <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf9f0] border-2 border-[#d2a63c] rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <svg className="w-5 h-5 text-[#d2a63c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                    </svg>
                    <h3 className="text-[#1d1912] font-bold text-lg">Your Login Credentials</h3>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4 space-y-3 border border-[#d2a63c]/20">
                    <div className="flex items-center justify-between">
                      <span className="text-[#1d1912] font-semibold">Username:</span>
                      <span className="text-[#d2a63c] font-bold text-lg">{submittedCredentials.username}</span>
                    </div>
                    <div className="h-px bg-[#d2a63c]/20"></div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#1d1912] font-semibold">Password:</span>
                      <span className="text-[#d2a63c] font-bold text-lg">{submittedCredentials.password}</span>
                    </div>
                  </div>
                  
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-amber-900 text-sm flex items-start gap-2">
                      <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span className="font-medium">Please save these credentials! You will need them to login and check your application status.</span>
                    </p>
                  </div>
                </div>
              )}

              <button
                onClick={handleCloseThankYouModal}
                className="mt-6 px-10 py-3 rounded-lg bg-gradient-to-r from-[#d2a63c] to-[#c9a04d] text-white hover:from-[#c39640] hover:to-[#b89043] transition-all font-bold shadow-lg w-full"
              >
                Return to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}