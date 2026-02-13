import { useState } from "react";
import { Calendar as CalendarIcon, ChevronDown, ArrowLeft } from "lucide-react";
import { ProgressStepper } from "./ProgressStepper";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ScrollArea } from "./ui/scroll-area";
import { Checkbox } from "./ui/checkbox";
import { format } from "date-fns";
import { OfficialDataFormData } from "../App";
import { SampleGuideModal } from "./SampleGuideModal";

interface OfficialDataFormProps {
  onNext: () => void;
  onBack: () => void;
  onStepClick?: (step: number) => void;
  maxPageReached?: number;
  onBackToWelcome: () => void;
  data: OfficialDataFormData;
  setData: (data: OfficialDataFormData) => void;
}

const DL_CODES = ["A", "A1", "B", "B1", "B2", "C", "D", "BE", "CE"];

export function OfficialDataForm({ onNext, onBack, onStepClick, maxPageReached, onBackToWelcome, data, setData }: OfficialDataFormProps) {
  const [isRestrictionOpen, setIsRestrictionOpen] = useState(false);

  // Validation function
  const isFormValid = () => {
    return true; // No validation required
  };

  const toggleRestriction = (code: string) => {
    const newRestrictions = data.selectedRestrictions.includes(code)
      ? data.selectedRestrictions.filter(c => c !== code)
      : [...data.selectedRestrictions, code];
    setData({ ...data, selectedRestrictions: newRestrictions });
  };

  const handleDriversLicenseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase();
    // Remove all non-alphanumeric characters
    const cleaned = value.replace(/[^A-Z0-9]/g, "");
    
    // Format as XXX-XX-XXXXXX
    let formatted = "";
    if (cleaned.length > 0) {
      formatted = cleaned.substring(0, 3);
      if (cleaned.length > 3) {
        formatted += "-" + cleaned.substring(3, 5);
      }
      if (cleaned.length > 5) {
        formatted += "-" + cleaned.substring(5, 11);
      }
    }
    
    setData({ ...data, driversLicenseNo: formatted });
  };

  const handleSssNoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Remove all non-numeric characters
    const cleaned = value.replace(/[^0-9]/g, "");
    
    // Format as 00-0000000-00
    let formatted = "";
    if (cleaned.length > 0) {
      formatted = cleaned.substring(0, 2);
      if (cleaned.length > 2) {
        formatted += "-" + cleaned.substring(2, 9);
      }
      if (cleaned.length > 9) {
        formatted += "-" + cleaned.substring(9, 11);
      }
    }
    
    setData({ ...data, sssNo: formatted });
  };

  const handleTinNoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Remove all non-numeric characters
    const cleaned = value.replace(/[^0-9]/g, "");
    
    // Format as 000-000-000-000 (max 12 digits, last 3 default to 000)
    let formatted = "";
    if (cleaned.length > 0) {
      formatted = cleaned.substring(0, 3);
      if (cleaned.length > 3) {
        formatted += "-" + cleaned.substring(3, 6);
      }
      if (cleaned.length > 6) {
        formatted += "-" + cleaned.substring(6, 9);
      }
      if (cleaned.length > 9) {
        formatted += "-" + cleaned.substring(9, 12);
      }
    }
    
    setData({ ...data, tinNo: formatted });
  };

  const handlePhilhealthNoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Remove all non-numeric characters
    const cleaned = value.replace(/[^0-9]/g, "");
    
    // Format as 17-02555295-5
    let formatted = "";
    if (cleaned.length > 0) {
      formatted = cleaned.substring(0, 2);
      if (cleaned.length > 2) {
        formatted += "-" + cleaned.substring(2, 10);
      }
      if (cleaned.length > 10) {
        formatted += "-" + cleaned.substring(10, 11);
      }
    }
    
    setData({ ...data, philhealthNo: formatted });
  };

  const handlePagibigNoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Remove all non-numeric characters
    const cleaned = value.replace(/[^0-9]/g, "");
    
    // Format as 1234-5678-9456
    let formatted = "";
    if (cleaned.length > 0) {
      formatted = cleaned.substring(0, 4);
      if (cleaned.length > 4) {
        formatted += "-" + cleaned.substring(4, 8);
      }
      if (cleaned.length > 8) {
        formatted += "-" + cleaned.substring(8, 12);
      }
    }
    
    setData({ ...data, pagibigNo: formatted });
  };

  return (
    <div className="p-4 sm:p-8 h-screen overflow-hidden">
      {/* Header with Go Back Button and Progress Stepper */}
      <div className="mb-4 sm:mb-6 relative">
        {/* Go Back Button - positioned on the left */}
        <div className="absolute left-0 top-0 z-10">
          <button
            onClick={onBackToWelcome}
            className="flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-[#d2a63c] text-[#1d1912] hover:bg-[#bb9325] transition-colors shadow-lg"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base font-semibold">Go Back</span>
          </button>
        </div>

        {/* Sample Guide Button - positioned on the right */}
        <div className="absolute right-0 top-0 z-10">
          <SampleGuideModal currentStep={2} />
        </div>

        {/* Progress Stepper - centered */}
        <ProgressStepper currentStep={2} onStepClick={onStepClick} maxPageReached={maxPageReached} />
      </div>
      
      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-[#1d1912] text-3xl font-bold text-center">Official Data</h1>
      </div>

      {/* Form Content */}
      <div className="max-w-full">
        <ScrollArea className="h-[700px] bg-white rounded-2xl">
          <div className="p-8">
            
            <div className="grid grid-cols-12 gap-x-8 gap-y-8">
              {/* SSS No */}
              <div className="col-span-6">
                <label className="text-[#1d1912] block mb-2 font-bold text-lg">
                  SSS No<span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={data.sssNo}
                  onChange={handleSssNoChange}
                  placeholder="00-0000000-00"
                  maxLength={13}
                  className="w-full px-6 py-3 rounded-full bg-[#f3f3e6] border border-[rgba(210,166,60,0.2)] text-[#1d1912] placeholder:text-[#8a8275] focus:outline-none focus:ring-1 focus:ring-[#d2a63c]"
                />
              </div>

              {/* Tax Identification No */}
              <div className="col-span-6">
                <label className="text-[#1d1912] block mb-2 font-bold text-lg">
                  Tax Identification No<span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={data.tinNo}
                  onChange={handleTinNoChange}
                  placeholder="000-000-000-000"
                  maxLength={15}
                  className="w-full px-6 py-3 rounded-full bg-[#f3f3e6] border border-[rgba(210,166,60,0.2)] text-[#1d1912] placeholder:text-[#8a8275] focus:outline-none focus:ring-1 focus:ring-[#d2a63c]"
                />
              </div>

              {/* Philhealth No */}
              <div className="col-span-6">
                <label className="text-[#1d1912] block mb-2 font-bold text-lg">
                  Philhealth No<span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={data.philhealthNo}
                  onChange={handlePhilhealthNoChange}
                  placeholder="00-00000000-0"
                  maxLength={13}
                  className="w-full px-6 py-3 rounded-full bg-[#f3f3e6] border border-[rgba(210,166,60,0.2)] text-[#1d1912] placeholder:text-[#8a8275] focus:outline-none focus:ring-1 focus:ring-[#d2a63c]"
                />
              </div>

              {/* PagIbig No */}
              <div className="col-span-6">
                <label className="text-[#1d1912] block mb-2 font-bold text-lg">
                  PagIbig No<span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={data.pagibigNo}
                  onChange={handlePagibigNoChange}
                  placeholder="0000-0000-0000"
                  maxLength={14}
                  className="w-full px-6 py-3 rounded-full bg-[#f3f3e6] border border-[rgba(210,166,60,0.2)] text-[#1d1912] placeholder:text-[#8a8275] focus:outline-none focus:ring-1 focus:ring-[#d2a63c]"
                />
              </div>

              {/* Security License No */}
              <div className="col-span-6">
                <label className="text-[#1d1912] block mb-2 font-bold text-lg">
                  Security License No<span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={data.securityLicenseNo}
                  onChange={(e) => setData({ ...data, securityLicenseNo: e.target.value })}
                  className="w-full px-6 py-3 rounded-full bg-[#f3f3e6] border border-[rgba(210,166,60,0.2)] text-[#1d1912] placeholder:text-[#8a8275] focus:outline-none focus:ring-1 focus:ring-[#d2a63c]"
                />
              </div>

              {/* Expiration Date for Security License */}
              <div className="col-span-6">
                <label className="text-[#1d1912] block mb-2 font-bold text-lg">
                  Expiration Date<span className="text-red-600">*</span>
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="w-full px-6 py-3 rounded-full bg-[#f3f3e6] border border-[rgba(210,166,60,0.2)] outline-none text-left flex items-center justify-between hover:border-[#d2a63c] transition-colors">
                      <span className={data.securityLicenseExpiration ? "text-[#1d1912]" : "text-[#8a8275]"}>
                        {data.securityLicenseExpiration ? format(data.securityLicenseExpiration, "MM-dd-yyyy") : "MM-DD-YYYY"}
                      </span>
                      <CalendarIcon className="w-5 h-5 text-[#d2a63c]" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white" align="start">
                    <Calendar
                      mode="single"
                      selected={data.securityLicenseExpiration}
                      onSelect={(date) => setData({ ...data, securityLicenseExpiration: date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Badge No */}
              <div className="col-span-6">
                <label className="text-[#1d1912] block mb-2 font-bold text-lg">Badge No</label>
                <input
                  type="text"
                  value={data.badgeNo}
                  onChange={(e) => setData({ ...data, badgeNo: e.target.value })}
                  className="w-full px-6 py-3 rounded-full bg-[#f3f3e6] border border-[rgba(210,166,60,0.2)] text-[#1d1912] placeholder:text-[#8a8275] focus:outline-none focus:ring-1 focus:ring-[#d2a63c]"
                />
              </div>

              {/* Empty space for grid alignment */}
              <div className="col-span-6"></div>

              {/* Driver's License No */}
              <div className="col-span-6">
                <label className="text-[#1d1912] block mb-2 font-bold text-lg">Driver's License No</label>
                <input
                  type="text"
                  value={data.driversLicenseNo}
                  onChange={handleDriversLicenseChange}
                  placeholder="000-00-000000"
                  maxLength={13}
                  className="w-full px-6 py-3 rounded-full bg-[#f3f3e6] border border-[rgba(210,166,60,0.2)] text-[#1d1912] placeholder:text-[#8a8275] focus:outline-none focus:ring-1 focus:ring-[#d2a63c]"
                />
              </div>

              {/* Expiration Date for Driver's License */}
              <div className="col-span-6">
                <label className="text-[#1d1912] block mb-2 font-bold text-lg">Expiration Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="w-full px-6 py-3 rounded-full bg-[#f3f3e6] border border-[rgba(210,166,60,0.2)] outline-none text-left flex items-center justify-between hover:border-[#d2a63c] transition-colors">
                      <span className={data.driversLicenseExpiration ? "text-[#1d1912]" : "text-[#8a8275]"}>
                        {data.driversLicenseExpiration ? format(data.driversLicenseExpiration, "MM-dd-yyyy") : "MM-DD-YYYY"}
                      </span>
                      <CalendarIcon className="w-5 h-5 text-[#d2a63c]" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white" align="start">
                    <Calendar
                      mode="single"
                      selected={data.driversLicenseExpiration}
                      onSelect={(date) => setData({ ...data, driversLicenseExpiration: date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Driver's License Restriction */}
              <div className="col-span-6">
                <label className="text-[#1d1912] block mb-2 font-bold text-lg">Driver's License Restriction</label>
                <Popover open={isRestrictionOpen} onOpenChange={setIsRestrictionOpen}>
                  <PopoverTrigger asChild>
                    <button className="w-full px-6 py-3 rounded-full bg-[#f3f3e6] border border-[rgba(210,166,60,0.2)] outline-none text-left flex items-center justify-between hover:border-[#d2a63c] transition-colors">
                      <span className={data.selectedRestrictions.length > 0 ? "text-[#1d1912]" : "text-[#8a8275]"}>
                        {data.selectedRestrictions.length > 0 
                          ? data.selectedRestrictions.join(", ") 
                          : "Select DL Code(s)"}
                      </span>
                      <ChevronDown className="w-5 h-5 text-[#d2a63c]" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 bg-white p-4" align="start">
                    <div className="space-y-3">
                      {DL_CODES.map((code) => (
                        <div key={code} className="flex items-center space-x-3">
                          <Checkbox
                            id={`dl-${code}`}
                            checked={data.selectedRestrictions.includes(code)}
                            onCheckedChange={() => toggleRestriction(code)}
                          />
                          <label
                            htmlFor={`dl-${code}`}
                            className="cursor-pointer select-none"
                          >
                            {code}
                          </label>
                        </div>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Empty space for grid alignment */}
              <div className="col-span-6"></div>

              {/* Referred By */}
              <div className="col-span-6">
                <label className="text-[#1d1912] block mb-2 font-bold text-lg">Referred By</label>
                <input
                  type="text"
                  value={data.referredBy}
                  onChange={(e) => setData({ ...data, referredBy: e.target.value })}
                  placeholder="Lastname, Firstname"
                  className="w-full px-6 py-3 rounded-full bg-[#f3f3e6] border border-[rgba(210,166,60,0.2)] text-[#1d1912] placeholder:text-[#8a8275] focus:outline-none focus:ring-1 focus:ring-[#d2a63c]"
                />
              </div>
            </div>

            <div className="flex justify-between mt-10">
              <button 
                onClick={onBack}
                className="px-8 py-2 rounded-full bg-[#d2a63c] text-[#1d1912] hover:bg-[#bb9325] transition-colors text-lg"
              >
                Previous
              </button>
              <button 
                onClick={onNext}
                disabled={!isFormValid()}
                className={`px-8 py-2 rounded-full transition-colors text-lg ${
                  isFormValid()
                    ? "bg-[#d2a63c] text-[#1d1912] hover:bg-[#bb9325] cursor-pointer"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Next Page
              </button>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}