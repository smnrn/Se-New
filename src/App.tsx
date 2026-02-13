import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { LoginPage } from "./components/LoginPage";
import { WelcomePage } from "./components/WelcomePage";
import { DataPrivacyNotice } from "./components/DataPrivacyNotice";
import { StatusPage } from "./components/StatusPage";
import { PersonalBackgroundForm } from "./components/PersonalBackgroundForm";
import { EducationalBackgroundForm } from "./components/EducationalBackgroundForm";
import { EmploymentBackgroundForm } from "./components/EmploymentBackgroundForm";
import { TrainingsReferencesForm } from "./components/TrainingsReferencesForm";
import { CertificationForm } from "./components/CertificationForm";
import { AdminDashboard } from "./components/admin/AdminDashboard";

// Define interfaces for form data
export interface PersonalBackgroundData {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix?: string;
  birthdate?: Date;
  age: string;
  birthPlace: string;
  gender: string;
  civilStatus: string;
  citizenship: string;
  religion: string;
  height: string;
  weight: string;
  contactNo: string;
  email: string;
  facebookName: string;
  presentProvince: string;
  presentCity: string;
  presentBarangay: string;
  presentStreetAddress?: string;
  permanentProvince: string;
  permanentCity: string;
  permanentBarangay: string;
  permanentStreetAddress?: string;
  dialectSpoken: string;
  skills: string;
  sssNo: string;
  philhealthNo?: string;
  tinNo?: string;
  pagibigNo?: string;
  idPhoto: File | null;
}

export interface EducationalBackgroundData {
  elementaryTo: string;
  secondaryTo: string;
  collegeTo: string;
  vocationalTo: string;
  highestEducation: string;
  elementarySchool: string;
  secondarySchool: string;
  collegeSchool: string;
  collegeProgram: string;
  vocationalSchool: string;
  vocationalProgram: string;
}

export interface Detachment {
  id: number;
  name: string;
  fromDate: Date | undefined;
  toDate: Date | undefined;
}

export interface Employment {
  id: number;
  agencyName: string;
  detachmentName: string;
  yearFrom: string;
  yearTo: string;
  contactPerson: string;
  contactNumber: string;
  position: string;
}

export interface EmploymentBackgroundData {
  employments: Employment[];
  isNA: boolean;
}

export interface TrainingRecord {
  id: number;
  name: string;
  mentor: string;
  venue: string;
  date: Date | undefined;
}

export interface ReferenceRecord {
  id: number;
  name: string;
  address: string;
  occupation: string;
  phoneNo: string;
}

export interface TrainingsReferencesData {
  trainings: TrainingRecord[];
  references: ReferenceRecord[];
}

export interface CertificationData {
  certify: boolean;
  signature: string | null;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(-1);
  const [maxPageReached, setMaxPageReached] = useState(1);
  const [applicantId, setApplicantId] = useState("");
  const [userRole, setUserRole] = useState<string>("");

  // Form data states
  const [personalData, setPersonalData] = useState<PersonalBackgroundData>({
    firstName: "",
    middleName: "",
    lastName: "",
    suffix: "",
    age: "",
    birthPlace: "",
    gender: "",
    civilStatus: "",
    citizenship: "",
    contactNo: "",
    height: "",
    weight: "",
    email: "",
    religion: "",
    facebookName: "",
    presentProvince: "",
    presentCity: "",
    presentBarangay: "",
    presentStreetAddress: "",
    permanentProvince: "",
    permanentCity: "",
    permanentBarangay: "",
    permanentStreetAddress: "",
    dialectSpoken: "",
    skills: "",
    sssNo: "",
    philhealthNo: "",
    tinNo: "",
    pagibigNo: "",
    idPhoto: null,
  });

  const [educationalData, setEducationalData] = useState<EducationalBackgroundData>({
    elementaryTo: "",
    secondaryTo: "",
    collegeTo: "",
    vocationalTo: "",
    highestEducation: "",
    elementarySchool: "",
    secondarySchool: "",
    collegeSchool: "",
    collegeProgram: "",
    vocationalSchool: "",
    vocationalProgram: "",
  });

  const [employmentData, setEmploymentData] = useState<EmploymentBackgroundData>({
    employments: [],
    isNA: false,
  });

  const [trainingsReferencesData, setTrainingsReferencesData] = useState<TrainingsReferencesData>({
    trainings: [],
    references: [],
  });

  const [certificationData, setCertificationData] = useState<CertificationData>({
    certify: false,
    signature: null,
  });

  const handleApplyClick = () => {
    setCurrentPage(0);
  };

  const handleJoinUs = () => {
    setCurrentPage(0.5); // Show data privacy notice
  };

  const handleAcceptPrivacy = () => {
    setCurrentPage(1); // Proceed to Personal Background Form
  };

  const handleDeclinePrivacy = () => {
    setCurrentPage(0); // Go back to Welcome Page
  };

  const handleNext = () => {
    setCurrentPage((prev) => {
      const nextPage = prev + 1;
      setMaxPageReached((max) => Math.max(max, nextPage));
      return nextPage;
    });
  };

  const handleBack = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleBackToWelcome = () => {
    setCurrentPage(-1); // Changed from 0 to -1 to go to landing page
    setApplicantId(""); // Clear applicant ID
    setUserRole(""); // Clear user role
  };

  const handleBackToLanding = () => {
    setCurrentPage(-1);
  };

  const handleCheckStatus = (id: string, password: string) => {
    setApplicantId(id);
    setCurrentPage(-2);
  };

  const handleLoginClick = () => {
    setCurrentPage(-3); // Login page
  };

  const handleLogin = (username: string, password: string, role: string) => {
    // Store user information
    setUserRole(role);
    
    // Route based on role
    if (role === "applicant") {
      // Set a mock applicant ID for demonstration
      setApplicantId(username);
      setCurrentPage(-2); // Applicant's Portal
    } else if (role === "admin" || role === "hr") {
      // Navigate to admin dashboard for both admin and HR roles
      setCurrentPage(-4);
    } else {
      // Default to applicant portal
      setApplicantId(username);
      setCurrentPage(-2);
    }
  };

  const handleLogout = () => {
    setUserRole("");
    setApplicantId("");
    setCurrentPage(-1); // Back to landing page
  };

  const handleStepClick = (step: number) => {
    // Prevent jumping ahead if step hasn't been reached
    if (step <= maxPageReached) {
      // Validate current form before allowing navigation
      if (currentPage === 1 && step > 1) {
        // Validate Personal Background Form
        const isValid = validatePersonalForm();
        if (!isValid) {
          alert("Please complete all required fields in Personal Background Form before proceeding.");
          return;
        }
      }
      setCurrentPage(step);
    } else {
      // Show message that they need to complete previous forms
      alert("Please complete the current form first before navigating to this section.");
    }
  };

  // Validation function for Personal Background Form
  const validatePersonalForm = () => {
    return (
      personalData.firstName.trim() !== "" &&
      personalData.email.trim() !== "" &&
      personalData.contactNo.trim() !== "" &&
      personalData.birthdate !== undefined &&
      personalData.gender.trim() !== "" &&
      personalData.citizenship.trim() !== "" &&
      personalData.civilStatus.trim() !== "" &&
      personalData.sssNo.trim() !== "" &&
      personalData.birthPlace.trim() !== "" &&
      personalData.height.trim() !== "" &&
      personalData.weight.trim() !== "" &&
      personalData.facebookName.trim() !== "" &&
      personalData.idPhoto !== null
    );
  };

  return (
    <div className="min-h-screen w-full" style={{ background: "linear-gradient(151.754deg, rgb(243, 243, 230) 0%, rgb(238, 205, 92) 100%)" }}>
      {currentPage === -1 && <LandingPage onApplyClick={handleApplyClick} onLoginClick={handleLoginClick} />}
      {currentPage === -2 && <StatusPage applicantId={applicantId} onBackToWelcome={handleBackToWelcome} userPhoto={personalData.idPhoto} />}
      {currentPage === -3 && <LoginPage onLogin={handleLogin} onBackToLanding={handleBackToLanding} />}
      {currentPage === 0 && <WelcomePage onJoinUs={handleJoinUs} onBackToLanding={handleBackToLanding} onCheckStatus={handleCheckStatus} />}
      {currentPage === 0.5 && <DataPrivacyNotice onAccept={handleAcceptPrivacy} onDecline={handleDeclinePrivacy} />}
      {currentPage === 1 && (
        <PersonalBackgroundForm
          onNext={handleNext}
          onStepClick={handleStepClick}
          maxPageReached={maxPageReached}
          onBackToWelcome={handleBackToWelcome}
          data={personalData}
          setData={setPersonalData}
        />
      )}
      {currentPage === 2 && (
        <EducationalBackgroundForm
          onNext={handleNext}
          onBack={handleBack}
          onStepClick={handleStepClick}
          maxPageReached={maxPageReached}
          onBackToWelcome={handleBackToWelcome}
          data={educationalData}
          setData={setEducationalData}
        />
      )}
      {currentPage === 3 && (
        <EmploymentBackgroundForm
          onNext={handleNext}
          onBack={handleBack}
          onStepClick={handleStepClick}
          maxPageReached={maxPageReached}
          onBackToWelcome={handleBackToWelcome}
          data={employmentData}
          setData={setEmploymentData}
        />
      )}
      {currentPage === 4 && (
        <TrainingsReferencesForm
          onNext={handleNext}
          onBack={handleBack}
          onStepClick={handleStepClick}
          maxPageReached={maxPageReached}
          onBackToWelcome={handleBackToWelcome}
          data={trainingsReferencesData}
          setData={setTrainingsReferencesData}
        />
      )}
      {currentPage === 5 && (
        <CertificationForm
          onBack={handleBack}
          onStepClick={handleStepClick}
          maxPageReached={maxPageReached}
          onBackToWelcome={handleBackToWelcome}
          onBackToLanding={handleBackToLanding}
          data={certificationData}
          setData={setCertificationData}
        />
      )}
      {currentPage === -4 && <AdminDashboard adminName={userRole === "admin" ? "ADMIN USER" : "HR USER"} onLogout={handleLogout} />}
    </div>
  );
}