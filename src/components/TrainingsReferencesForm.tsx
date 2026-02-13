import { useEffect } from "react";
import { Calendar as CalendarIcon, ArrowLeft, X, Award } from "lucide-react";
import { ProgressStepper } from "./ProgressStepper";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { format } from "date-fns";
import { TrainingsReferencesData, TrainingRecord, ReferenceRecord } from "../App";
import { SampleGuideModal } from "./SampleGuideModal";

interface TrainingsReferencesFormProps {
  onNext: () => void;
  onBack: () => void;
  onStepClick?: (step: number) => void;
  maxPageReached?: number;
  onBackToWelcome: () => void;
  data: TrainingsReferencesData;
  setData: (data: TrainingsReferencesData) => void;
}

export function TrainingsReferencesForm({ onNext, onBack, onStepClick, maxPageReached, onBackToWelcome, data, setData }: TrainingsReferencesFormProps) {
  // Initialize with one training and reference if empty
  useEffect(() => {
    if (data.trainings.length === 0) {
      setData({
        ...data,
        trainings: [{ id: 1, name: "", mentor: "", venue: "", date: undefined }]
      });
    }
    if (data.references.length === 0) {
      setData({
        ...data,
        references: [{ id: 1, name: "", address: "", occupation: "", phoneNo: "" }]
      });
    }
  }, []);

  const addTraining = () => {
    if (data.trainings.length < 3) {
      const newId = data.trainings.length > 0 ? Math.max(...data.trainings.map(t => t.id)) + 1 : 1;
      setData({
        ...data,
        trainings: [...data.trainings, { id: newId, name: "", mentor: "", venue: "", date: undefined }]
      });
    }
  };

  const removeTraining = (id: number) => {
    if (data.trainings.length > 1) {
      setData({
        ...data,
        trainings: data.trainings.filter(t => t.id !== id)
      });
    }
  };

  const addReference = () => {
    if (data.references.length < 3) {
      const newId = data.references.length > 0 ? Math.max(...data.references.map(r => r.id)) + 1 : 1;
      setData({
        ...data,
        references: [...data.references, { id: newId, name: "", address: "", occupation: "", phoneNo: "" }]
      });
    }
  };

  const removeReference = (id: number) => {
    if (data.references.length > 1) {
      setData({
        ...data,
        references: data.references.filter(r => r.id !== id)
      });
    }
  };

  const updateTraining = (id: number, field: keyof TrainingRecord, value: any) => {
    setData({
      ...data,
      trainings: data.trainings.map(t => t.id === id ? { ...t, [field]: value } : t)
    });
  };

  const updateReference = (id: number, field: keyof ReferenceRecord, value: any) => {
    setData({
      ...data,
      references: data.references.map(r => r.id === id ? { ...r, [field]: value } : r)
    });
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
            <SampleGuideModal currentStep={4} />
          </div>

          {/* Progress Stepper */}
          <ProgressStepper currentStep={4} onStepClick={onStepClick} maxPageReached={maxPageReached} />
        </div>

        {/* Main Form Container */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-[#d2a63c] via-[#e0b451] to-[#d2a63c] px-8 py-6">
            <h1 className="text-2xl font-bold text-white text-center flex items-center justify-center gap-3">
              <Award className="w-6 h-6" />
              Trainings & References
            </h1>
            <p className="text-center text-white/90 mt-1 text-sm">Add your training seminars and character references</p>
          </div>

          {/* Form Content */}
          <div className="p-8 max-h-[70vh] overflow-y-auto">
            {/* Trainings Section */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-[#1d1912] mb-4">Training Seminars</h2>
              <div className="space-y-6">
                {data.trainings.map((training, index) => (
                  <div key={training.id} className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30 relative">
                    {/* Remove Button */}
                    {data.trainings.length > 1 && (
                      <button
                        onClick={() => removeTraining(training.id)}
                        className="absolute top-4 right-4 p-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors"
                        title="Remove training"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}

                    <h3 className="text-lg font-semibold text-[#1d1912] mb-4">Training #{index + 1}</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Training Name */}
                      <div className="md:col-span-2">
                        <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                          Training Name
                        </label>
                        <input
                          type="text"
                          value={training.name}
                          onChange={(e) => updateTraining(training.id, 'name', e.target.value)}
                          placeholder="Enter training name"
                          className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                        />
                      </div>

                      {/* Mentor */}
                      <div>
                        <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                          Mentor/Facilitator
                        </label>
                        <input
                          type="text"
                          value={training.mentor}
                          onChange={(e) => updateTraining(training.id, 'mentor', e.target.value)}
                          placeholder="Enter mentor name"
                          className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                        />
                      </div>

                      {/* Venue */}
                      <div>
                        <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                          Venue
                        </label>
                        <input
                          type="text"
                          value={training.venue}
                          onChange={(e) => updateTraining(training.id, 'venue', e.target.value)}
                          placeholder="Enter venue"
                          className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                        />
                      </div>

                      {/* Date */}
                      <div className="md:col-span-2">
                        <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                          Date
                        </label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <button className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 text-left flex items-center justify-between hover:border-[#d2a63c] focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all outline-none">
                              <span className={training.date ? "text-gray-900" : "text-gray-400 text-sm"}>
                                {training.date ? format(training.date, "dd/MM/yyyy") : "Select date"}
                              </span>
                              <CalendarIcon className="w-4 h-4 text-[#d2a63c]" />
                            </button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0 bg-white" align="start">
                            <Calendar
                              mode="single"
                              selected={training.date}
                              onSelect={(date) => updateTraining(training.id, 'date', date)}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Add Training Button */}
                {data.trainings.length < 3 && (
                  <button
                    onClick={addTraining}
                    className="w-full px-6 py-4 rounded-lg border-2 border-dashed border-[#d2a63c] bg-[#d2a63c]/5 text-[#d2a63c] hover:bg-[#d2a63c]/10 transition-all font-semibold text-lg"
                  >
                    + Add Another Training
                  </button>
                )}
              </div>
            </div>

            {/* References Section */}
            <div>
              <h2 className="text-xl font-bold text-[#1d1912] mb-4">Character References</h2>
              <div className="space-y-6">
                {data.references.map((reference, index) => (
                  <div key={reference.id} className="bg-gradient-to-br from-[#f3f3e6] to-[#faf8f0] p-6 rounded-xl border border-[#d2a63c]/30 relative">
                    {/* Remove Button */}
                    {data.references.length > 1 && (
                      <button
                        onClick={() => removeReference(reference.id)}
                        className="absolute top-4 right-4 p-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors"
                        title="Remove reference"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}

                    <h3 className="text-lg font-semibold text-[#1d1912] mb-4">Reference #{index + 1}</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="md:col-span-2">
                        <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={reference.name}
                          onChange={(e) => updateReference(reference.id, 'name', e.target.value)}
                          placeholder="Enter full name"
                          className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                        />
                      </div>

                      {/* Address */}
                      <div className="md:col-span-2">
                        <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                          Address
                        </label>
                        <input
                          type="text"
                          value={reference.address}
                          onChange={(e) => updateReference(reference.id, 'address', e.target.value)}
                          placeholder="Enter complete address"
                          className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                        />
                      </div>

                      {/* Occupation */}
                      <div>
                        <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                          Occupation
                        </label>
                        <input
                          type="text"
                          value={reference.occupation}
                          onChange={(e) => updateReference(reference.id, 'occupation', e.target.value)}
                          placeholder="Enter occupation"
                          className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                        />
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label className="text-sm font-semibold text-[#1d1912] block mb-2">
                          Phone Number
                        </label>
                        <input
                          type="text"
                          value={reference.phoneNo}
                          onChange={(e) => updateReference(reference.id, 'phoneNo', e.target.value)}
                          placeholder="Enter phone number"
                          className="w-full px-4 py-3 rounded-lg bg-white border border-[#d2a63c]/30 outline-none focus:border-[#d2a63c] focus:ring-2 focus:ring-[#d2a63c]/20 transition-all placeholder:text-gray-400 text-gray-900"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {/* Add Reference Button */}
                {data.references.length < 3 && (
                  <button
                    onClick={addReference}
                    className="w-full px-6 py-4 rounded-lg border-2 border-dashed border-[#d2a63c] bg-[#d2a63c]/5 text-[#d2a63c] hover:bg-[#d2a63c]/10 transition-all font-semibold text-lg"
                  >
                    + Add Another Reference
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="px-8 py-6 border-t-2 border-gray-200">
            <div className="flex justify-between items-center">
              <button
                onClick={onBack}
                className="px-6 py-3 rounded-lg bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50 hover:border-[#d2a63c] transition-all font-semibold flex items-center gap-2 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>

              <button 
                onClick={onNext}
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