import { useState } from "react";
import { HelpCircle, X } from "lucide-react";

interface SampleGuideModalProps {
  currentStep: number;
}

export function SampleGuideModal({ currentStep }: SampleGuideModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  const getSampleData = () => {
    switch (currentStep) {
      case 1: // Personal Information
        return {
          title: "Personal Information - Sample Guide",
          sections: [
            {
              heading: "Basic Information",
              fields: [
                { label: "First Name", value: "Juan" },
                { label: "Middle Name", value: "Santos" },
                { label: "Last Name", value: "Dela Cruz" },
                { label: "Birthdate", value: "05-15-1995" },
                { label: "Age", value: "29" },
                { label: "Birth Place", value: "123 Rizal Street, Manila, Metro Manila" },
              ]
            },
            {
              heading: "Address Information",
              fields: [
                { label: "Present Address", value: "456 Mabini Avenue, Quezon City, Metro Manila" },
                { label: "Provincial Address", value: "789 San Miguel, Tarlac City, Tarlac" },
              ]
            },
            {
              heading: "Personal Details",
              fields: [
                { label: "Civil Status", value: "Single" },
                { label: "Gender", value: "Male" },
                { label: "Citizenship", value: "Filipino" },
                { label: "Contact No", value: "(+63) 912 345 6789" },
                { label: "SSS No.", value: "12-3456789-0" },
                { label: "Height", value: "175 cm" },
                { label: "Weight", value: "70 kg" },
                { label: "Email", value: "juan.delacruz@gmail.com" },
                { label: "Religion", value: "Roman Catholic" },
                { label: "Facebook Name", value: "Juan Dela Cruz" },
                { label: "Dialect Spoken", value: "Tagalog, Ilocano" },
                { label: "Skills", value: "Emergency response, communication, customer service, first aid" },
              ]
            }
          ]
        };
      
      case 2: // Educational Background
        return {
          title: "Educational Background - Sample Guide",
          sections: [
            {
              heading: "Elementary Education",
              fields: [
                { label: "School Name", value: "Manila Elementary School" },
                { label: "Year Graduated", value: "2007" },
              ]
            },
            {
              heading: "Secondary Education",
              fields: [
                { label: "School Name", value: "Quezon City High School" },
                { label: "Year Graduated", value: "2011" },
              ]
            },
            {
              heading: "College Education",
              fields: [
                { label: "School Name", value: "University of Manila" },
                { label: "Program/Course", value: "Bachelor of Science in Criminology" },
                { label: "Year Graduated", value: "2015" },
              ]
            },
            {
              heading: "Vocational/Technical",
              fields: [
                { label: "School Name", value: "Philippine Security Training Center" },
                { label: "Program/Course", value: "Basic Security Training Course" },
                { label: "Year Graduated", value: "2016" },
              ]
            },
            {
              heading: "Highest Educational Attainment",
              fields: [
                { label: "Level", value: "Bachelor's Degree" },
              ]
            }
          ]
        };

      case 3: // Employment Background
        return {
          title: "Employment Background - Sample Guide",
          sections: [
            {
              heading: "Previous Employment Records",
              fields: [
                { label: "Agency/Company #1", value: "ABC Security Agency" },
                { label: "Detachment", value: "SM Mall Makati" },
                { label: "Year From - To", value: "2016 - 2018" },
                { label: "Contact Person", value: "Maria Santos" },
                { label: "Contact Number", value: "0917 123 4567" },
                { label: "Position", value: "Security Guard" },
              ]
            },
            {
              heading: "",
              fields: [
                { label: "Agency/Company #2", value: "XYZ Security Services" },
                { label: "Detachment", value: "Robinsons Galleria" },
                { label: "Year From - To", value: "2018 - 2020" },
                { label: "Contact Person", value: "Jose Reyes" },
                { label: "Contact Number", value: "0918 234 5678" },
                { label: "Position", value: "Senior Security Guard" },
              ]
            },
            {
              heading: "",
              fields: [
                { label: "Agency/Company #3", value: "DEF Protection Solutions" },
                { label: "Detachment", value: "BGC Corporate Plaza" },
                { label: "Year From - To", value: "2020 - 2024" },
                { label: "Contact Person", value: "Anna Garcia" },
                { label: "Contact Number", value: "0919 345 6789" },
                { label: "Position", value: "Security Supervisor" },
              ]
            }
          ]
        };

      case 4: // Trainings & References
        return {
          title: "Trainings & References - Sample Guide",
          sections: [
            {
              heading: "Training Records",
              fields: [
                { label: "Training #1", value: "Basic Security Training" },
                { label: "Mentor/Facilitator", value: "Sgt. Ricardo Cruz" },
                { label: "Venue", value: "Philippine Security Training Center, Manila" },
                { label: "Date", value: "03-15-2016" },
              ]
            },
            {
              heading: "",
              fields: [
                { label: "Training #2", value: "First Aid and CPR Training" },
                { label: "Mentor/Facilitator", value: "Dr. Angela Tan" },
                { label: "Venue", value: "Philippine Red Cross, Quezon City" },
                { label: "Date", value: "08-20-2018" },
              ]
            },
            {
              heading: "",
              fields: [
                { label: "Training #3", value: "Crisis Management Seminar" },
                { label: "Mentor/Facilitator", value: "Col. Fernando Santos" },
                { label: "Venue", value: "Manila Convention Center" },
                { label: "Date", value: "11-10-2022" },
              ]
            },
            {
              heading: "Character References",
              fields: [
                { label: "Reference #1 Name", value: "Roberto Martinez" },
                { label: "Address", value: "123 Luna Street, Makati City" },
                { label: "Occupation", value: "Business Manager" },
                { label: "Phone Number", value: "0917 111 2222" },
              ]
            },
            {
              heading: "",
              fields: [
                { label: "Reference #2 Name", value: "Carmen Lopez" },
                { label: "Address", value: "456 Aguinaldo Ave, Paranaque City" },
                { label: "Occupation", value: "School Principal" },
                { label: "Phone Number", value: "0918 333 4444" },
              ]
            }
          ]
        };

      case 5: // Certification
        return {
          title: "Certification - Sample Guide",
          sections: [
            {
              heading: "Applicant Certification",
              fields: [
                { label: "Checkbox", value: "✓ I certify that all information provided is true and correct" },
                { label: "Signature", value: "[Digital signature or handwritten signature]" },
                { label: "Note", value: "Please ensure all previous sections are complete before submitting" },
              ]
            }
          ]
        };

      default:
        return {
          title: "Sample Guide",
          sections: []
        };
    }
  };

  const sampleData = getSampleData();

  return (
    <>
      {/* Help Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#d2a63c] text-[#1d1912] hover:bg-[#bb9325] transition-colors shadow-lg"
        title="View Sample Guide"
      >
        <HelpCircle className="w-5 h-5" />
        <span className="font-semibold text-sm sm:text-base">Sample Guide</span>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)}>
          <div 
            className="bg-white rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden shadow-2xl border-2 border-[#d2a63c]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#1d1912] to-[#4a3f2a] px-6 py-4 flex items-center justify-between">
              <h2 className="text-[#d2a63c] font-bold text-xl sm:text-2xl">{sampleData.title}</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-[#d2a63c] hover:text-[#ecc55c] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(85vh-80px)] bg-[#f3f3e6]">
              <div className="mb-6 p-4 bg-white rounded-xl border border-[#d2a63c]/30">
                <p className="text-[#1d1912] text-sm">
                  <strong className="text-[#d2a63c]">Note:</strong> This is a sample guide to help you understand the correct format and type of information required for each field. Please adjust the information according to your personal details.
                </p>
              </div>

              <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-300">
                <p className="text-[#1d1912] text-sm">
                  <strong className="text-blue-700">Important:</strong> Fields with an asterisk (<span className="text-red-600">*</span>) are required fields and must be filled out in order to proceed to the next step.
                </p>
              </div>

              {sampleData.sections.map((section, sectionIndex) => (
                <div key={sectionIndex} className="mb-6 bg-white rounded-xl p-6 border border-[#d2a63c]/20 shadow-sm">
                  {section.heading && (
                    <h3 className="text-[#1d1912] font-bold text-lg mb-4 pb-2 border-b-2 border-[#d2a63c]">
                      {section.heading}
                    </h3>
                  )}
                  <div className="space-y-3">
                    {section.fields.map((field, fieldIndex) => (
                      <div key={fieldIndex} className="flex flex-col sm:flex-row sm:items-start gap-2">
                        <span className="text-[#1d1912] font-semibold min-w-[200px]">{field.label}:</span>
                        <span className="text-[#4a3f2a] bg-[#f3f3e6] px-3 py-1.5 rounded-full flex-1">{field.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Note about N/A */}
              {currentStep === 3 && (
                <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-300">
                  <p className="text-[#1d1912] text-sm">
                    <strong className="text-amber-700">Tip:</strong> If you have no previous employment experience, the form will automatically populate with "N/A" when you proceed to the next section.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}