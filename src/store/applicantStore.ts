// Applicant data store - synced with backend API
import { adminAPI, applicantAPI } from '../services/api';

export interface Applicant {
  id: string;
  name: string;
  email: string;
  phone: string;
  appliedDate: string;
  status: "DRAFT" | "APPLIED" | "INTERVIEW" | "EXAM" | "HIRED" | "REJECTED" | "RECONSIDERED" | "FOR_REVIEW";
  statusColor: string;
  interviewDate?: string;
  examDate?: string;
  position?: string;
  age?: number;
  address?: string;
  interviewSchedule?: {
    type: 'online' | 'facetoface';
    dateTime: string;
    meetingLink?: string;
    venueAddress?: string;
  };
  examSchedule?: {
    dateTime: string;
    venueAddress: string;
    roomNumber?: string;
    notes?: string;
  };
}

export function getStatusColor(status: string): string {
  switch (status.toUpperCase()) {
    case 'DRAFT':
      return 'bg-gray-50 text-gray-700 border-gray-200';
    case 'APPLIED':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'INTERVIEW':
      return 'bg-purple-50 text-purple-700 border-purple-200';
    case 'EXAM':
      return 'bg-orange-50 text-orange-700 border-orange-200';
    case 'HIRED':
      return 'bg-green-50 text-green-700 border-green-200';
    case 'REJECTED':
      return 'bg-red-50 text-red-700 border-red-200';
    case 'RECONSIDERED':
      return 'bg-yellow-50 text-yellow-700 border-yellow-200';
    case 'FOR_REVIEW':
      return 'bg-cyan-50 text-cyan-700 border-cyan-200';
    default:
      return 'bg-gray-50 text-gray-700 border-gray-200';
  }
}

// Data store class for managing applicants
class ApplicantStore {
  private applicants: Applicant[] = [];
  private listeners: Array<() => void> = [];

  // Subscribe to changes
  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Notify all listeners
  private notify() {
    this.listeners.forEach(listener => listener());
  }

  // Fetch all applicants from API
  async fetchApplicants(params?: { status?: string; search?: string; page?: number; limit?: number }) {
    try {
      const response = await adminAPI.getApplicants(params);
      this.applicants = response.data.map(applicant => ({
        ...applicant,
        statusColor: getStatusColor(applicant.status),
      }));
      this.notify();
      return response;
    } catch (error) {
      console.error('Error fetching applicants:', error);
      throw error;
    }
  }

  // Fetch single applicant details
  async fetchApplicantDetails(id: string) {
    try {
      const applicant = await adminAPI.getApplicantDetails(id);
      return {
        ...applicant,
        statusColor: getStatusColor(applicant.status),
      };
    } catch (error) {
      console.error('Error fetching applicant details:', error);
      throw error;
    }
  }

  // Update applicant status
  async updateStatus(id: string, status: Applicant['status'], data?: any) {
    try {
      await adminAPI.updateApplicantStatus(id, status, data);
      
      // Update local data
      const index = this.applicants.findIndex(a => a.id === id);
      if (index !== -1) {
        this.applicants[index] = {
          ...this.applicants[index],
          status,
          statusColor: getStatusColor(status),
        };
      }
      
      this.notify();
    } catch (error) {
      console.error('Error updating applicant status:', error);
      throw error;
    }
  }

  // Schedule interview
  async scheduleInterview(id: string, data: {
    type: 'online' | 'facetoface';
    dateTime: string;
    meetingLink?: string;
    venueAddress?: string;
  }) {
    try {
      await adminAPI.scheduleInterview(id, data);
      
      // Update status to INTERVIEW
      await this.updateStatus(id, 'INTERVIEW');
      
      // Update local data with interview schedule
      const index = this.applicants.findIndex(a => a.id === id);
      if (index !== -1) {
        this.applicants[index] = {
          ...this.applicants[index],
          interviewDate: data.dateTime,
          interviewSchedule: data,
        };
      }
      
      this.notify();
    } catch (error) {
      console.error('Error scheduling interview:', error);
      throw error;
    }
  }

  // Schedule exam
  async scheduleExam(id: string, data: {
    dateTime: string;
    venueAddress: string;
    roomNumber?: string;
    notes?: string;
  }) {
    try {
      await adminAPI.scheduleExam(id, data);
      
      // Update status to EXAM
      await this.updateStatus(id, 'EXAM');
      
      // Update local data with exam schedule
      const index = this.applicants.findIndex(a => a.id === id);
      if (index !== -1) {
        this.applicants[index] = {
          ...this.applicants[index],
          examDate: data.dateTime,
          examSchedule: data,
        };
      }
      
      this.notify();
    } catch (error) {
      console.error('Error scheduling exam:', error);
      throw error;
    }
  }

  // Get all applicants from local cache
  getApplicants() {
    return this.applicants;
  }

  // Get applicant by ID from local cache
  getApplicantById(id: string) {
    return this.applicants.find(a => a.id === id);
  }

  // Fetch applicant's own application (for applicant portal)
  async fetchMyApplication() {
    try {
      const application = await applicantAPI.getMyApplication();
      return {
        ...application,
        statusColor: getStatusColor(application.status),
      };
    } catch (error) {
      console.error('Error fetching my application:', error);
      throw error;
    }
  }

  // Request reconsideration
  async requestReconsideration(applicationId: string) {
    try {
      await applicantAPI.requestReconsideration(applicationId);
      this.notify();
    } catch (error) {
      console.error('Error requesting reconsideration:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const applicantStore = new ApplicantStore();

export default applicantStore;