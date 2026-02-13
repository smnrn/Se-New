import { useState } from "react";
import { Check, Shield, Lock, FileText, AlertCircle } from "lucide-react";
import shieldLogo from "figma:asset/7f3903323aa5c33f1926c704449e10e613df3397.png";
import Button from "../imports/Button";

interface DataPrivacyNoticeProps {
  onAccept: () => void;
  onDecline: () => void;
}

export function DataPrivacyNotice({ onAccept, onDecline }: DataPrivacyNoticeProps) {
  const [hasAgreed, setHasAgreed] = useState(false);

  const handleAccept = () => {
    if (hasAgreed) {
      onAccept();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      {/* Home Button */}
      <div className="absolute left-8 top-8 z-10">
        <Button onClick={onDecline} />
      </div>

      {/* Main Container */}
      <div className="w-full max-w-4xl">
        {/* Header Section */}
        <div className="bg-white rounded-t-2xl shadow-sm border border-gray-200 border-b-0 p-8">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#d2a63c] to-[#c39640] rounded-full flex items-center justify-center mb-4 shadow-lg">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">
              Data Privacy Notice
            </h1>
            <p className="text-gray-600 text-center">
              Please read carefully before proceeding with your application
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="bg-white shadow-sm border-x border-gray-200">
          <div className="max-h-[60vh] overflow-y-auto px-8 py-6">
            <div className="space-y-6">
              {/* Introduction */}
              <section className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">Introduction</h2>
                  <p className="text-gray-700 leading-relaxed">
                    Jamila & Co. Security Services, Inc. is committed to protecting the privacy and security of your personal information. This Data Privacy Notice explains how we collect, use, disclose, and protect your personal data in accordance with the Data Privacy Act of 2012 (Republic Act No. 10173) and its implementing rules and regulations.
                  </p>
                </div>
              </section>

              {/* Information We Collect */}
              <section className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Lock className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">Information We Collect</h2>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    We collect the following types of personal information during the application process:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                      <span>Personal identification information (name, birthdate, age, gender, civil status)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                      <span>Contact information (address, phone number, email, social media accounts)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                      <span>Physical characteristics (height, weight, ID photo)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                      <span>Government-issued identification numbers (SSS, TIN, PhilHealth, Pag-IBIG, Security License, Driver's License)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                      <span>Educational background and qualifications</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                      <span>Employment history and work experience</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                      <span>Training records and professional references</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Age Requirement Alert */}
              <div className="bg-amber-50 border-l-4 border-amber-500 rounded-lg p-5">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-amber-900 mb-1">Application Requirements</h3>
                    <p className="text-amber-800 text-sm leading-relaxed">
                      <strong>Please note:</strong> Applicants must be between <strong>18 to 45 years old</strong> to be eligible for employment. This age requirement is strictly enforced in accordance with our company policy and industry standards for security personnel.
                    </p>
                  </div>
                </div>
              </div>

              {/* Purpose of Collection */}
              <section>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">Purpose of Collection</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Your personal information will be used for the following purposes:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-start gap-2 bg-gray-50 p-3 rounded-lg">
                    <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">Processing and evaluation of your employment application</span>
                  </div>
                  <div className="flex items-start gap-2 bg-gray-50 p-3 rounded-lg">
                    <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">Verification of your credentials and background</span>
                  </div>
                  <div className="flex items-start gap-2 bg-gray-50 p-3 rounded-lg">
                    <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">Communication regarding your application status</span>
                  </div>
                  <div className="flex items-start gap-2 bg-gray-50 p-3 rounded-lg">
                    <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">Compliance with legal and regulatory requirements</span>
                  </div>
                </div>
              </section>

              {/* Data Sharing */}
              <section>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Data Sharing and Disclosure</h2>
                <p className="text-gray-700 leading-relaxed">
                  We may share your personal information with government agencies for verification purposes and compliance with legal requirements. Your information will not be shared with third parties for marketing purposes without your explicit consent.
                </p>
              </section>

              {/* Data Security */}
              <section>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Data Security</h2>
                <p className="text-gray-700 leading-relaxed">
                  We implement reasonable and appropriate organizational, physical, and technical security measures to protect your personal information against unauthorized access, disclosure, alteration, or destruction.
                </p>
              </section>

              {/* Your Rights */}
              <section>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">Your Rights</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Under the Data Privacy Act, you have the right to:
                </p>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-gray-700">
                    <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                    <span>Be informed about the collection and processing of your personal data</span>
                  </div>
                  <div className="flex items-start gap-2 text-gray-700">
                    <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                    <span>Access your personal data and request corrections or updates</span>
                  </div>
                  <div className="flex items-start gap-2 text-gray-700">
                    <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                    <span>Object to the processing of your personal data</span>
                  </div>
                  <div className="flex items-start gap-2 text-gray-700">
                    <Check className="w-4 h-4 text-[#d2a63c] mt-1 flex-shrink-0" />
                    <span>Request erasure or blocking of your personal data under certain circumstances</span>
                  </div>
                </div>
              </section>

              {/* Contact Information */}
              <section className="bg-gray-50 rounded-lg p-5">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">Contact Information</h2>
                <div className="space-y-2 text-gray-700">
                  <p><span className="font-semibold">Phone:</span> (02) 70892386</p>
                  <p><span className="font-semibold">Email:</span> info@jci.com.ph</p>
                  <p><span className="font-semibold">Address:</span> 81 JCI Corporate Centre Lantana St., Cubao, Quezon City</p>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Footer Section */}
        <div className="bg-white rounded-b-2xl shadow-sm border border-gray-200 border-t-0 p-6">
          {/* Consent Box */}
          <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] border-2 border-[#d2a63c] rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 text-center mb-3">Consent</h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              By checking the box below and clicking "I Accept", you acknowledge that you have read, understood, and consent to the collection, use, and processing of your personal information as described in this Data Privacy Notice.
            </p>
          </div>

          {/* Checkbox */}
          <div className="flex items-start gap-3 mb-6">
            <button
              onClick={() => setHasAgreed(!hasAgreed)}
              className={`flex-shrink-0 w-6 h-6 border-2 rounded flex items-center justify-center transition-all ${
                hasAgreed
                  ? "bg-[#d2a63c] border-[#d2a63c]"
                  : "bg-white border-gray-400 hover:border-[#d2a63c]"
              }`}
            >
              {hasAgreed && <Check className="w-4 h-4 text-white" />}
            </button>
            <label 
              onClick={() => setHasAgreed(!hasAgreed)}
              className="text-sm text-gray-700 cursor-pointer select-none font-medium"
            >
              I have read and understood the Data Privacy Notice, and I consent to the collection and processing of my personal information for the purposes stated above.
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={onDecline}
              className="px-8 py-3 rounded-lg bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50 transition-all font-semibold min-w-[140px]"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              disabled={!hasAgreed}
              className={`px-8 py-3 rounded-lg transition-all font-semibold min-w-[140px] ${
                hasAgreed
                  ? "bg-[#d2a63c] hover:bg-[#c39640] text-white shadow-md hover:shadow-lg"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              I Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
