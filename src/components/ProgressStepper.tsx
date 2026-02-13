import { User, GraduationCap, Briefcase, Award, FileCheck } from "lucide-react";

interface ProgressStepperProps {
  currentStep?: number;
  onStepClick?: (step: number) => void;
  maxPageReached?: number;
}

export function ProgressStepper({ currentStep = 1, onStepClick, maxPageReached = 1 }: ProgressStepperProps) {
  const steps = [
    { id: 1, label: "Personal Background", icon: User },
    { id: 2, label: "Educational Background", icon: GraduationCap },
    { id: 3, label: "Employment Background", icon: Briefcase },
    { id: 4, label: "Trainings & References", icon: Award },
    { id: 5, label: "Certification", icon: FileCheck },
  ];

  // Calculate progress percentage based on completed steps
  // Progress goes from 0% (step 1) to 100% (step 6)
  const progressPercentage = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="max-w-6xl mx-auto px-2 sm:px-4">
      <div className="relative">
        {/* Progress line container - positioned at circle centers */}
        <div 
          className="absolute top-[20px] sm:top-[28px] h-[4px] sm:h-[6px]" 
          style={{ 
            left: 'calc(50% / 5 + 20px)', // Dynamic center of first step + circle radius
            right: 'calc(50% / 5 + 20px)'  // Same on the right
          }}
        >
          {/* Background line (light golden) */}
          <div className="absolute inset-0 bg-[rgba(210,166,60,0.2)] rounded-full" />
          
          {/* Progress line (golden) */}
          <div 
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#d2a63c] to-[#c9a04d] transition-all duration-300 rounded-full shadow-md"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Steps */}
        <div className="relative flex justify-between gap-1 sm:gap-2">
          {steps.map((step) => {
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;
            const canClick = step.id <= maxPageReached;
            const StepIcon = step.icon;
            
            return (
              <div key={step.id} className="flex flex-col items-center justify-start flex-1 min-w-0">
                {/* Circle */}
                <button
                  onClick={() => onStepClick?.(step.id)}
                  disabled={!canClick}
                  className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full border-[3px] sm:border-[4px] flex items-center justify-center transition-all duration-300 relative z-10 shrink-0 ${
                    canClick ? "cursor-pointer hover:scale-110 shadow-lg" : "cursor-not-allowed opacity-50"
                  } ${
                    isActive
                      ? "bg-gradient-to-br from-[#d2a63c] to-[#c9a04d] border-[#d2a63c] shadow-xl"
                      : isCompleted
                      ? "bg-[#d2a63c] border-[#d2a63c] shadow-lg"
                      : "bg-white border-gray-300"
                  }`}
                >
                  <StepIcon className={`w-4 h-4 sm:w-6 sm:h-6 ${
                    isActive || isCompleted ? "text-white" : "text-gray-400"
                  }`} />
                </button>
                
                {/* Label */}
                <div 
                  className={`mt-2 sm:mt-3 text-center leading-tight font-medium text-xs sm:text-sm px-1 ${
                    isActive ? "text-[#d2a63c] font-semibold" : "text-gray-600"
                  } ${!canClick ? "opacity-50" : ""}`} 
                >
                  {step.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}