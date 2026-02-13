import api from './api';

// Type definitions for form data
export interface PersonalBackgroundData {
  surname: string;
  first_name: string;
  middle_name: string;
  birth_date: string;
  age: number;
  birth_place: string;
  religion: string;
  nationality: string;
  sex: string;
  civil_status: string;
  height: string;
  weight: string;
  present_address: string;
  provincial_address: string;
  landline: string;
  mobile_number: string;
  email: string;
  sss_number: string;
  pagibig_number: string;
  philhealth_number: string;
  tin_number: string;
  emergency_contact_name: string;
  emergency_contact_relationship: string;
  emergency_contact_address: string;
  emergency_contact_number: string;
}

export interface EducationalBackgroundData {
  elementary_school: string;
  elementary_address: string;
  elementary_year_graduated: string;
  secondary_school: string;
  secondary_address: string;
  secondary_year_graduated: string;
  vocational_school: string;
  vocational_address: string;
  vocational_year_graduated: string;
  college_school: string;
  college_address: string;
  college_year_graduated: string;
}

export interface EmploymentRecord {
  id?: string;
  company_name: string;
  company_address: string;
  position: string;
  date_from: string;
  date_to: string;
  reason_for_leaving: string;
}

export interface EmploymentBackgroundData {
  employment_records: EmploymentRecord[];
}

export interface TrainingRecord {
  id?: string;
  training_title: string;
  training_venue: string;
  training_date: string;
}

export interface CharacterReference {
  id?: string;
  name: string;
  occupation: string;
  contact_number: string;
}

export interface TrainingsReferencesData {
  trainings: TrainingRecord[];
  character_references: CharacterReference[];
}

export interface CertificationData {
  data_privacy_accepted: boolean;
  certify_true_correct: boolean;
  signature_date: string;
}

export interface CompleteApplicationData {
  personal_background: PersonalBackgroundData;
  educational_background: EducationalBackgroundData;
  employment_background: EmploymentBackgroundData;
  trainings_references: TrainingsReferencesData;
  certification: CertificationData;
}

export interface ApplicationResponse {
  success: boolean;
  message: string;
  data?: any;
}

/**
 * Application Service
 * Handles all application form-related API calls
 */
export const applicationService = {
  /**
   * Get application data for an applicant
   * Endpoint: GET /api/applications/{applicantId}
   */
  async getApplication(applicantId: string): Promise<CompleteApplicationData> {
    const response = await api.get(`/applications/${applicantId}`);
    return response.data.data;
  },

  /**
   * Submit/Update Personal Background
   * Endpoint: PUT /api/applications/{applicantId}/personal-background
   */
  async updatePersonalBackground(
    applicantId: string,
    data: PersonalBackgroundData
  ): Promise<ApplicationResponse> {
    const response = await api.put(`/applications/${applicantId}/personal-background`, data);
    return response.data;
  },

  /**
   * Submit/Update Educational Background
   * Endpoint: PUT /api/applications/{applicantId}/educational-background
   */
  async updateEducationalBackground(
    applicantId: string,
    data: EducationalBackgroundData
  ): Promise<ApplicationResponse> {
    const response = await api.put(`/applications/${applicantId}/educational-background`, data);
    return response.data;
  },

  /**
   * Submit/Update Employment Background
   * Endpoint: PUT /api/applications/{applicantId}/employment-background
   */
  async updateEmploymentBackground(
    applicantId: string,
    data: EmploymentBackgroundData
  ): Promise<ApplicationResponse> {
    const response = await api.put(`/applications/${applicantId}/employment-background`, data);
    return response.data;
  },

  /**
   * Submit/Update Trainings and References
   * Endpoint: PUT /api/applications/{applicantId}/trainings-references
   */
  async updateTrainingsReferences(
    applicantId: string,
    data: TrainingsReferencesData
  ): Promise<ApplicationResponse> {
    const response = await api.put(`/applications/${applicantId}/trainings-references`, data);
    return response.data;
  },

  /**
   * Submit/Update Certification
   * Endpoint: PUT /api/applications/{applicantId}/certification
   */
  async updateCertification(
    applicantId: string,
    data: CertificationData
  ): Promise<ApplicationResponse> {
    const response = await api.put(`/applications/${applicantId}/certification`, data);
    return response.data;
  },

  /**
   * Submit complete application
   * Endpoint: POST /api/applications/{applicantId}/submit
   */
  async submitApplication(applicantId: string): Promise<ApplicationResponse> {
    const response = await api.post(`/applications/${applicantId}/submit`);
    return response.data;
  },

  /**
   * Get form progress
   * Endpoint: GET /api/applications/{applicantId}/progress
   */
  async getProgress(applicantId: string): Promise<{
    completed_sections: string[];
    current_step: number;
  }> {
    const response = await api.get(`/applications/${applicantId}/progress`);
    return response.data.data;
  },
};

export default applicationService;
