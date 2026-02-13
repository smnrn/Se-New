import { useEffect } from "react";
import { ArrowLeft, X, Briefcase } from "lucide-react";
import { ProgressStepper } from "./ProgressStepper";
import { EmploymentBackgroundData, Employment } from "../App";
import { SampleGuideModal } from "./SampleGuideModal";

interface EmploymentBackgroundFormProps {
  onNext: () => void;
  onBack: () => void;
  onStepClick?: (step: number) => void;
  maxPageReached?: number;
  onBackToWelcome: () => void;
  data: EmploymentBackgroundData;
  setData: (data: EmploymentBackgroundData) => void;
}

export function EmploymentBackgroundForm({ onNext, onBack, onStepClick, maxPageReached, onBackToWelcome, data, setData }: EmploymentBackgroundFormProps) {
  // Initialize with one employment record if empty
  useEffect(() => {
    if (!data.isNA && data.employments.length === 0) {
      setData({
        ...data,
        employments: [{
          id: 1,
          agencyName: "",
          detachmentName: "",
          yearFrom: "",
          yearTo: "",
          contactPerson: "",
          contactNumber: "",
          position: ""
        }]
      });
    }
  }, []);

  const formatContactNumber = (value: string) => {
    const digits = value.replace(/\D/g, '');
    
    if (digits.length <= 3) {
      return digits;
    } else if (digits.length <= 6) {
      return `${digits.slice(0, 3)} ${digits.slice(3)}`;
    } else {
      return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 10)}`;
    }
  };

  const addEmployment = () => {
    const newId = data.employments.length > 0 ? Math.max(...data.employments.map(e => e.id)) + 1 : 1;
    setData({
      ...data,
      employments: [...data.employments, {
        id: newId,
        agencyName: "",
        detachmentName: "",
        yearFrom: "",
        yearTo: "",
        contactPerson: "",
        contactNumber: "",
        position: ""
      }]
    });
  };

  const removeEmployment = (id: number) => {
    if (data.employments.length > 1) {
      setData({
        ...data,
        employments: data.employments.filter(e => e.id !== id)
      });
    }
  };

  const updateEmployment = (id: number, field: keyof Employment, value: any) => {
    if (field === 'contactNumber') {
      const formattedValue = formatContactNumber(value);
      setData({
        ...data,
        employments: data.employments.map(e => e.id === id ? { ...e, [field]: formattedValue } : e)
      });
    } else {
      setData({
        ...data,
        employments: data.employments.map(e => e.id === id ? { ...e, [field]: value } : e)
      });
    }
  };

  const handleNext = () => {
    // Check if all fields are empty
    const allFieldsEmpty = data.employments.every(emp => 
      emp.agencyName.trim() === "" &&
      emp.detachmentName.trim() === "" &&
      emp.yearFrom.trim() === "" &&
      emp.yearTo.trim() === "" &&
      emp.contactPerson.trim() === "" &&
      emp.contactNumber.trim() === "" &&
      emp.position.trim() === ""
    );

    // If all fields are empty, fill with N/A
    if (allFieldsEmpty) {
      setData({
        employments: [{
          id: 1,
          agencyName: "N/A",
          detachmentName: "N/A",
          yearFrom: "N/A",
          yearTo: "N/A",
          contactPerson: "N/A",
          contactNumber: "N/A",
          position: "N/A"
        }],
        isNA: true
      });
    }

    onNext();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <SampleGuideModal currentStep={3} />
          </div>

          {/* Progress Stepper */}
          <ProgressStepper currentStep={3} onStepClick={onStepClick} maxPageReached={maxPageReached} />
        </div>

        {/* Main Form Container */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-[#d2a63c] via-[#e0b451] to-[#d2a63c] px-8 py-6">
            <h1 className="text-2xl font-bold text-white text-center flex items-center justify-center gap-3">
              <Briefcase className="w-6 h-6" />
              Employment Background
            </h1>
            <p className="text-center text-white/90 mt-1 text-sm">Add your previous employment history</p>
          </div>

          {/* Form Content */}
          <div className="p-8">
            <div className="space-y-6">
              {/* Employment Records */}
              {data.employments.map((employment, index) => (
                <div key={employment.id} className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30 relative">
                  {/* Remove Button */}
                  {data.employments.length > 1 && (
                    <button
                      onClick={() => removeEmployment(employment.id)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors"
                      title="Remove employment"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}

                  <h3 className="text-lg font-semibold text-[#1d1912] mb-4">Employment #{index + 1}</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Agency/Company Name */}
                    <div>
                      <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                        Agency/Company Name
                      </label>
                      <input
                        type="text"
                        value={employment.agencyName}
                        onChange={(e) => updateEmployment(employment.id, 'agencyName', e.target.value)}
                        placeholder="Enter agency/company name"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                      />
                    </div>

                    {/* Detachment Name */}
                    <div>
                      <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                        Detachment Name
                      </label>
                      <input
                        type="text"
                        value={employment.detachmentName}
                        onChange={(e) => updateEmployment(employment.id, 'detachmentName', e.target.value)}
                        placeholder="Enter detachment name"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                      />
                    </div>

                    {/* From Year */}
                    <div>
                      <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                        From
                      </label>
                      <input
                        type="text"
                        value={employment.yearFrom}
                        onChange={(e) => updateEmployment(employment.id, 'yearFrom', e.target.value)}
                        placeholder="MM/YYYY"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                      />
                    </div>

                    {/* To Year */}
                    <div>
                      <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                        To
                      </label>
                      <input
                        type="text"
                        value={employment.yearTo}
                        onChange={(e) => updateEmployment(employment.id, 'yearTo', e.target.value)}
                        placeholder="MM/YYYY or Present"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                      />
                    </div>

                    {/* Position */}
                    <div>
                      <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                        Position
                      </label>
                      <input
                        type="text"
                        value={employment.position}
                        onChange={(e) => updateEmployment(employment.id, 'position', e.target.value)}
                        placeholder="Enter position"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                      />
                    </div>

                    {/* Contact Person */}
                    <div>
                      <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                        Contact Person
                      </label>
                      <input
                        type="text"
                        value={employment.contactPerson}
                        onChange={(e) => updateEmployment(employment.id, 'contactPerson', e.target.value)}
                        placeholder="Lastname, Firstname"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                      />
                    </div>

                    {/* Contact Number */}
                    <div className="md:col-span-2">
                      <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                        Contact Number
                      </label>
                      <div className="flex gap-2">
                        <div className="px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 text-gray-700 font-medium text-sm">
                          +63
                        </div>
                        <input
                          type="text"
                          value={employment.contactNumber}
                          onChange={(e) => updateEmployment(employment.id, 'contactNumber', e.target.value)}
                          placeholder="912 345 6789"
                          maxLength={12}
                          className="flex-1 px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Add Employment Button */}
              <button
                onClick={addEmployment}
                className="w-full px-6 py-4 rounded-lg border-2 border-dashed border-[#d2a63c] bg-[#d2a63c]/5 text-[#d2a63c] hover:bg-[#d2a63c]/10 transition-all font-semibold text-lg"
              >
                + Add Another Employment
              </button>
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
                onClick={handleNext}
                className="px-10 py-3 rounded-lg bg-gradient-to-r from-[#d2a63c] to-[#c9a04d] text-white hover:from-[#c39640] hover:to-[#b89043] transition-all font-bold shadow-md hover:shadow-lg"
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