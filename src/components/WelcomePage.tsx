import { ImageWithFallback } from "./figma/ImageWithFallback";
import shieldLogo from "figma:asset/7f3903323aa5c33f1926c704449e10e613df3397.png";
import Button from "../imports/Button";
import { Shield, Award, Users, CheckCircle } from "lucide-react";

interface WelcomePageProps {
  onJoinUs: () => void;
  onBackToLanding: () => void;
  onCheckStatus: (applicantId: string, password: string) => void;
}

export function WelcomePage({ onJoinUs, onBackToLanding }: WelcomePageProps) {
  return (
    <div 
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
      style={{ backgroundImage: "linear-gradient(162.327deg, rgb(243, 243, 230) 8.0864%, rgb(238, 205, 92) 91.914%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}
    >
      {/* Home Button */}
      <div className="absolute left-8 top-8 h-[48px] w-[135.05px] z-10">
        <Button onClick={onBackToLanding} />
      </div>

      {/* Centered Content Container */}
      <div className="flex items-center justify-center gap-20">
        {/* Left Section - White Container with Form Content */}
        <div className="relative">
          {/* White Container Background */}
          <div className="bg-[rgb(255,255,255)] opacity-80 rounded-[16px] h-[540px] w-[490px] shadow-2xl" />

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-12">
            {/* APPLY NOW! Title */}
            <p className="font-['Arimo:Bold_Italic',sans-serif] italic leading-[40px] text-[40px] text-black text-center text-nowrap whitespace-pre font-bold">
              APPLY NOW!
            </p>

            {/* Subtitle */}
            <p className="font-['Arimo:Italic',sans-serif] font-normal italic leading-[24px] text-[16px] text-black text-center mt-2 w-[420px]">
              Join our team of professional security experts and make a difference in keeping communities safe.
            </p>

            {/* Fill up text */}
            <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] text-[16px] text-black text-center mt-8 whitespace-pre font-bold">
              Fill up the application form to register!
            </p>

            {/* Join Us Button */}
            <button
              onClick={onJoinUs}
              className="bg-[#c9a04c] hover:bg-[#bb9325] box-border content-stretch flex flex-col h-[50px] items-center justify-center rounded-[25px] mt-3 w-[420px] transition-colors duration-300 relative shadow-md"
            >
              <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[24px] text-[20px] text-black text-center">Join Us</p>
            </button>

            {/* Why Join Us Section */}
            <div className="mt-8 w-[420px]">
              <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[24px] text-[14px] text-black text-center mb-4">
                Why Join Our Team?
              </p>
              
              <div className="grid grid-cols-2 gap-3">
                {/* Feature 1 */}
                <div className="flex flex-col items-center bg-[#f3f3e6] rounded-lg p-3 border border-[#d2a63c]/30">
                  <Shield className="w-6 h-6 text-[#c9a04c] mb-1" />
                  <p className="font-['Arimo:Regular',sans-serif] text-[11px] text-black text-center font-semibold">
                    Professional Training
                  </p>
                </div>
                
                {/* Feature 2 */}
                <div className="flex flex-col items-center bg-[#f3f3e6] rounded-lg p-3 border border-[#d2a63c]/30">
                  <Award className="w-6 h-6 text-[#c9a04c] mb-1" />
                  <p className="font-['Arimo:Regular',sans-serif] text-[11px] text-black text-center font-semibold">
                    Competitive Benefits
                  </p>
                </div>
                
                {/* Feature 3 */}
                <div className="flex flex-col items-center bg-[#f3f3e6] rounded-lg p-3 border border-[#d2a63c]/30">
                  <Users className="w-6 h-6 text-[#c9a04c] mb-1" />
                  <p className="font-['Arimo:Regular',sans-serif] text-[11px] text-black text-center font-semibold">
                    Supportive Team
                  </p>
                </div>
                
                {/* Feature 4 */}
                <div className="flex flex-col items-center bg-[#f3f3e6] rounded-lg p-3 border border-[#d2a63c]/30">
                  <CheckCircle className="w-6 h-6 text-[#c9a04c] mb-1" />
                  <p className="font-['Arimo:Regular',sans-serif] text-[11px] text-black text-center font-semibold">
                    Career Growth
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Logo and Company Name */}
        <div className="flex flex-col items-center">
          {/* Shield Logo */}
          <img 
            alt="Jamila & Co. Security Services Shield Logo" 
            className="w-[280px] h-[280px] object-contain pointer-events-none" 
            src={shieldLogo} 
          />

          {/* Company Name */}
          <p className="font-['Scada:Bold',sans-serif] leading-[70px] not-italic text-[48px] text-black text-center text-nowrap mt-4 whitespace-pre">
            Jamila & Co. Security
          </p>
          <p className="font-['Scada:Bold_Italic',sans-serif] italic leading-[70px] text-[48px] text-black text-center w-[300px]">
            Services, Inc.
          </p>
        </div>
      </div>
    </div>
  );
}