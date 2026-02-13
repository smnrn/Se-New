import api from './api';

export interface ApplicationStep {
  step_number: number;
  title: string;
  status: 'Accepted' | 'Pending' | 'Submitted' | 'Rejected' | 'Scheduled' | 'Cancelled';
  message?: string;
  applicant_name?: string;
  timestamp?: string;
  meeting_link?: string;
  meeting_date_time?: string;
  exam_notes?: string;
  exam_date_time?: string;
  exam_location?: string;
  exam_room?: string;
}

export interface StatusResponse {
  success: boolean;
  applicant_id: string;
  steps: ApplicationStep[];
}

export interface ReconsiderationResponse {
  success: boolean;
  message: string;
}

/**
 * Status Service
 * Handles application status tracking and reconsideration requests
 */
export const statusService = {
  /**
   * Get application status for an applicant
   * Endpoint: GET /api/applications/{applicantId}/status
   */
  async getStatus(applicantId: string): Promise<StatusResponse> {
    const response = await api.get(`/applications/${applicantId}/status`);
    return response.data;
  },

  /**
   * Submit reconsideration request
   * Endpoint: POST /api/applications/{applicantId}/reconsideration
   */
  async submitReconsideration(
    applicantId: string,
    reason?: string
  ): Promise<ReconsiderationResponse> {
    const response = await api.post(`/applications/${applicantId}/reconsideration`, {
      reason: reason || 'Request for exam reconsideration',
    });
    return response.data;
  },

  /**
   * Check if reconsideration is available
   * (Client-side logic - checks if interview passed but exam failed)
   */
  canRequestReconsideration(steps: ApplicationStep[]): boolean {
    const interviewStep = steps.find(s => s.step_number === 2);
    const examStep = steps.find(s => s.step_number === 3);
    return interviewStep?.status === 'Accepted' && examStep?.status === 'Rejected';
  },
};

export default statusService;
