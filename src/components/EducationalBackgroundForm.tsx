import { ArrowLeft, GraduationCap } from "lucide-react";
import { ProgressStepper } from "./ProgressStepper";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { EducationalBackgroundData } from "../App";
import { SampleGuideModal } from "./SampleGuideModal";

interface EducationalBackgroundFormProps {
  onNext: () => void;
  onBack: () => void;
  onStepClick?: (step: number) => void;
  maxPageReached?: number;
  onBackToWelcome: () => void;
  data: EducationalBackgroundData;
  setData: (data: EducationalBackgroundData) => void;
}

export function EducationalBackgroundForm({ onNext, onBack, onStepClick, maxPageReached, onBackToWelcome, data, setData }: EducationalBackgroundFormProps) {
  // Validation function to check if all required fields are filled
  const isFormValid = () => {
    // Required fields: Elementary School, High School, Year Graduated (High School), and Highest Educational Level
    return (
      data.elementarySchool.trim() !== "" &&
      data.secondarySchool.trim() !== "" &&
      data.secondaryTo.trim() !== "" &&
      data.highestEducation.trim() !== ""
    );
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
            <SampleGuideModal currentStep={2} />
          </div>

          {/* Progress Stepper */}
          <ProgressStepper currentStep={2} onStepClick={onStepClick} maxPageReached={maxPageReached} />
        </div>

        {/* Main Form Container */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-[#d2a63c] via-[#e0b451] to-[#d2a63c] px-8 py-6">
            <h1 className="text-2xl font-bold text-white text-center flex items-center justify-center gap-3">
              <GraduationCap className="w-6 h-6" />
              Educational Background
            </h1>
            <p className="text-center text-white/90 mt-1 text-sm">Please fill out all required fields</p>
          </div>

          {/* Form Content */}
          <div className="p-8">
            <div className="space-y-6">
              {/* Elementary School */}
              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                      Elementary School <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={data.elementarySchool}
                      onChange={(e) => setData({ ...data, elementarySchool: e.target.value })}
                      placeholder="Enter school name"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                      Year Graduated
                    </label>
                    <input
                      type="text"
                      value={data.elementaryTo}
                      onChange={(e) => setData({ ...data, elementaryTo: e.target.value })}
                      placeholder="YYYY"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                    />
                  </div>
                </div>
              </div>

              {/* High School */}
              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                      High School <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={data.secondarySchool}
                      onChange={(e) => setData({ ...data, secondarySchool: e.target.value })}
                      placeholder="Enter school name"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                      Year Graduated <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={data.secondaryTo}
                      onChange={(e) => setData({ ...data, secondaryTo: e.target.value })}
                      placeholder="YYYY"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                    />
                  </div>
                </div>
              </div>

              {/* College */}
              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="md:col-span-2">
                    <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                      College
                    </label>
                    <input
                      type="text"
                      value={data.collegeSchool}
                      onChange={(e) => setData({ ...data, collegeSchool: e.target.value })}
                      placeholder="Enter school name"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                      Year Graduated
                    </label>
                    <input
                      type="text"
                      value={data.collegeTo}
                      onChange={(e) => setData({ ...data, collegeTo: e.target.value })}
                      placeholder="YYYY"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                    Program
                  </label>
                  <input
                    type="text"
                    value={data.collegeProgram}
                    onChange={(e) => setData({ ...data, collegeProgram: e.target.value })}
                    placeholder="Enter program"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                  />
                </div>
              </div>

              {/* Vocational School */}
              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="md:col-span-2">
                    <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                      Vocational School
                    </label>
                    <input
                      type="text"
                      value={data.vocationalSchool}
                      onChange={(e) => setData({ ...data, vocationalSchool: e.target.value })}
                      placeholder="Enter school name"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                      Year Graduated
                    </label>
                    <input
                      type="text"
                      value={data.vocationalTo}
                      onChange={(e) => setData({ ...data, vocationalTo: e.target.value })}
                      placeholder="YYYY"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                    Program
                  </label>
                  <input
                    type="text"
                    value={data.vocationalProgram}
                    onChange={(e) => setData({ ...data, vocationalProgram: e.target.value })}
                    placeholder="Enter program"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                  />
                </div>
              </div>

              {/* Highest Educational Level */}
              <div className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30">
                <label className="text-sm font-semibold text-[#1d1912] block mb-3">
                  Highest Educational Level <span className="text-red-600">*</span>
                </label>
                <Select value={data.highestEducation} onValueChange={(value) => setData({ ...data, highestEducation: value })}>
                  <SelectTrigger className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none h-auto text-gray-900 focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all">
                    <SelectValue placeholder="Select education level" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    <SelectItem value="High School">High School</SelectItem>
                    <SelectItem value="Undergraduate">Undergraduate</SelectItem>
                    <SelectItem value="College Level">College Level</SelectItem>
                    <SelectItem value="College Graduate">College Graduate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t-2 border-gray-200">
              <button
                onClick={onBack}
                className="px-6 py-3 rounded-lg bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50 hover:border-[#d2a63c] transition-all font-semibold flex items-center gap-2 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>

              <button 
                onClick={onNext}
                disabled={!isFormValid()}
                className="px-10 py-3 rounded-lg bg-gradient-to-r from-[#d2a63c] to-[#c9a04d] text-white hover:from-[#c39640] hover:to-[#b89043] disabled:bg-gray-300 disabled:cursor-not-allowed disabled:from-gray-300 disabled:to-gray-300 transition-all font-bold shadow-md hover:shadow-lg"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}