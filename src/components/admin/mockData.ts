// Mock data for admin dashboard
import type { Applicant } from "../../store/applicantStore";

export interface DashboardStats {
  totalApplicants: number;
  totalChange: number;
  pendingReview: number;
  pendingChange: number;
  pendingApproval: number;
  forInterview: number;
  scheduledInterviews: number;
  interviewsChange: number;
  hired: number;
  hiredChange: number;
}

export interface StatusCounts {
  all: number;
  applied: number;
  interview: number;
  exam: number;
  hired: number;
  rejected: number;
  reconsidered: number;
}

// Helper function to get status counts from applicants data
export function getStatusCounts(applicants?: Applicant[]): StatusCounts {
  if (!applicants || applicants.length === 0) {
    return {
      all: 0,
      applied: 0,
      interview: 0,
      exam: 0,
      hired: 0,
      rejected: 0,
      reconsidered: 0,
    };
  }

  const counts: StatusCounts = {
    all: applicants.length,
    applied: 0,
    interview: 0,
    exam: 0,
    hired: 0,
    rejected: 0,
    reconsidered: 0,
  };

  applicants.forEach((applicant) => {
    const status = applicant.status.toLowerCase();
    if (status === "applied") counts.applied++;
    else if (status === "interview") counts.interview++;
    else if (status === "exam") counts.exam++;
    else if (status === "hired") counts.hired++;
    else if (status === "rejected") counts.rejected++;
    else if (status === "reconsidered") counts.reconsidered++;
  });

  return counts;
}

// Helper function to get dashboard statistics
export function getDashboardStats(applicants?: Applicant[]): DashboardStats {
  if (!applicants || applicants.length === 0) {
    return {
      totalApplicants: 0,
      totalChange: 0,
      pendingReview: 0,
      pendingChange: 0,
      pendingApproval: 0,
      forInterview: 0,
      scheduledInterviews: 0,
      interviewsChange: 0,
      hired: 0,
      hiredChange: 0,
    };
  }

  const counts = getStatusCounts(applicants);
  
  return {
    totalApplicants: counts.all,
    totalChange: 12, // Mock percentage change
    pendingReview: counts.applied,
    pendingChange: 8,
    pendingApproval: 5,
    forInterview: 3,
    scheduledInterviews: counts.interview + counts.exam,
    interviewsChange: 15,
    hired: counts.hired,
    hiredChange: 5,
  };
}

// Helper function to format dates
export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return dateString;
  }
}

// Helper function to get status color classes
export function getStatusColor(status: string): string {
  const statusLower = status.toLowerCase();
  
  switch (statusLower) {
    case "applied":
      return "bg-blue-100 text-blue-700 border-blue-200";
    case "interview":
      return "bg-purple-100 text-purple-700 border-purple-200";
    case "exam":
      return "bg-orange-100 text-orange-700 border-orange-200";
    case "hired":
      return "bg-green-100 text-green-700 border-green-200";
    case "rejected":
      return "bg-red-100 text-red-700 border-red-200";
    case "reconsidered":
      return "bg-cyan-100 text-cyan-700 border-cyan-200";
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
}

// Mock applicants data for ReportsPage (empty array that can be populated from API)
export const applicantsData: Applicant[] = [];