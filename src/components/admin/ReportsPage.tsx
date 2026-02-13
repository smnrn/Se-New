import { useState, useMemo, useEffect } from "react";
import { BarChart, Download, Calendar, FileText, TrendingUp, Users, Clock, CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { applicantStore } from "../../store/applicantStore";
import type { Applicant } from "../../store/applicantStore";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const years = ["2025", "2024", "2023", "2022"];

export function ReportsPage() {
  const [reportType, setReportType] = useState<"monthly" | "semi-annual" | "annual">("monthly");
  const [selectedMonth, setSelectedMonth] = useState("January");
  const [selectedYear, setSelectedYear] = useState("2025");
  const [applicantsData, setApplicantsData] = useState<Applicant[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await applicantStore.getApplicants();
      setApplicantsData(data);
    };
    fetchData();
  }, []);

  // Calculate report data based on selected filters
  const reportData = useMemo(() => {
    const year = parseInt(selectedYear);
    const monthIndex = months.indexOf(selectedMonth);
    
    let startDate: Date;
    let endDate: Date;
    let periodLabel: string;

    if (reportType === "monthly") {
      startDate = new Date(year, monthIndex, 1);
      endDate = new Date(year, monthIndex + 1, 0);
      periodLabel = `${selectedMonth} ${selectedYear}`;
    } else if (reportType === "semi-annual") {
      const semester = monthIndex < 6 ? 1 : 2;
      startDate = new Date(year, semester === 1 ? 0 : 6, 1);
      endDate = new Date(year, semester === 1 ? 6 : 12, 0);
      periodLabel = `${semester === 1 ? 'First' : 'Second'} Half of ${selectedYear}`;
    } else { // annual
      startDate = new Date(year, 0, 1);
      endDate = new Date(year, 12, 0);
      periodLabel = `Year ${selectedYear}`;
    }

    // Filter applicants based on date range
    const filteredApplicants = applicantsData.filter(app => {
      const appDate = new Date(app.appliedDate);
      return appDate >= startDate && appDate <= endDate;
    });

    const totalApplications = filteredApplicants.length;
    const hired = filteredApplicants.filter(a => a.status === "HIRED").length;
    const rejected = filteredApplicants.filter(a => a.status === "REJECTED").length;
    const applied = filteredApplicants.filter(a => a.status === "APPLIED").length;
    const interview = filteredApplicants.filter(a => a.status === "INTERVIEW").length;
    const exam = filteredApplicants.filter(a => a.status === "EXAM").length;
    const reconsidered = filteredApplicants.filter(a => a.status === "RECONSIDERED").length;

    const reachedInterview = filteredApplicants.filter(a => a.interviewDate !== null && a.interviewDate !== undefined).length;
    const reachedExam = filteredApplicants.filter(a => a.examDate !== null && a.examDate !== undefined).length;

    const hiringRate = totalApplications > 0 ? ((hired / totalApplications) * 100).toFixed(1) : "0";
    const interviewRate = totalApplications > 0 ? ((reachedInterview / totalApplications) * 100).toFixed(1) : "0";
    const examRate = totalApplications > 0 ? ((reachedExam / totalApplications) * 100).toFixed(1) : "0";
    const rejectionRate = totalApplications > 0 ? ((rejected / totalApplications) * 100).toFixed(1) : "0";

    return {
      periodLabel,
      totalApplications,
      newApplications: applied,
      hired,
      rejected,
      applied,
      interview,
      exam,
      reconsidered,
      reachedInterview,
      reachedExam,
      hiringRate,
      interviewRate,
      examRate,
      rejectionRate,
      filteredApplicants,
    };
  }, [reportType, selectedMonth, selectedYear, applicantsData]);

  const handleExportPDF = () => {
    alert(`Exporting ${reportData.periodLabel} Report as PDF...\n\nReport Summary:\n- Total Applications: ${reportData.totalApplications}\n- Hired: ${reportData.hired}\n- Hiring Success Rate: ${reportData.hiringRate}%\n\nThis would generate a comprehensive PDF report in a production environment.`);
  };

  const getReportTypeLabel = () => {
    switch (reportType) {
      case "monthly": return "Monthly";
      case "semi-annual": return "Semi-Annual";
      case "annual": return "Annual";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-['Arimo:Bold',sans-serif] text-3xl text-[#1d1912]">
            Reports & Analytics
          </h1>
          <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mt-1">
            Generate and download recruitment reports
          </p>
        </div>
      </div>

      {/* Report Configuration */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912]">
            Report Configuration
          </h2>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-[#d2a63c]" />
            <span className="font-['Arimo:Bold',sans-serif] text-[#1d1912]">
              Viewing: {reportData.periodLabel}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
              Report Type
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value as any)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d2a63c] focus:border-transparent font-['Arimo:Regular',sans-serif] shadow-sm bg-[#d2a63c] text-white font-bold"
            >
              <option value="monthly">Monthly Report</option>
              <option value="semi-annual">Semi-Annual Report</option>
              <option value="annual">Annual Report</option>
            </select>
          </div>
          {reportType === "monthly" && (
            <div>
              <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
                Month
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d2a63c] focus:border-transparent font-['Arimo:Regular',sans-serif] shadow-sm"
              >
                {months.map(month => (
                  <option key={month} value={month}>{month}</option>
                ))}
              </select>
            </div>
          )}
          {reportType === "semi-annual" && (
            <div>
              <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
                Semester
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d2a63c] focus:border-transparent font-['Arimo:Regular',sans-serif] shadow-sm"
              >
                <option value="January">First Half (Jan - Jun)</option>
                <option value="July">Second Half (Jul - Dec)</option>
              </select>
            </div>
          )}
          <div>
            <label className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912] mb-2 block">
              Year
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d2a63c] focus:border-transparent font-['Arimo:Regular',sans-serif] shadow-sm"
            >
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Report Content */}
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-['Arimo:Bold',sans-serif] text-2xl text-[#1d1912]">
              {getReportTypeLabel()} Recruitment Report
            </h2>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mt-1">
              Summary for {reportData.periodLabel}
            </p>
          </div>
          <button 
            onClick={handleExportPDF}
            className="flex items-center gap-2 px-6 py-3 bg-[#d2a63c] hover:bg-[#bb9325] text-white rounded-xl font-['Arimo:Bold',sans-serif] transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-6 border border-yellow-200">
            <div className="flex items-center justify-between mb-2">
              <FileText className="w-8 h-8 text-yellow-600" />
              {reportData.totalApplications > 0 && (
                <span className="text-xs font-['Arimo:Bold',sans-serif] text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">
                  Active
                </span>
              )}
            </div>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mb-1">
              Total Applications
            </p>
            <p className="font-['Arimo:Bold',sans-serif] text-4xl text-[#1d1912]">
              {reportData.totalApplications}
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-blue-600" />
              <span className="text-xs font-['Arimo:Bold',sans-serif] text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                New
              </span>
            </div>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mb-1">
              New Applications
            </p>
            <p className="font-['Arimo:Bold',sans-serif] text-4xl text-[#1d1912]">
              {reportData.newApplications}
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-6 border border-green-200">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
              <span className="text-xs font-['Arimo:Bold',sans-serif] text-green-600 bg-green-100 px-2 py-1 rounded-full">
                Success
              </span>
            </div>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mb-1">
              Hired
            </p>
            <p className="font-['Arimo:Bold',sans-serif] text-4xl text-[#1d1912]">
              {reportData.hired}
            </p>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-white rounded-xl p-6 border border-red-200">
            <div className="flex items-center justify-between mb-2">
              <XCircle className="w-8 h-8 text-red-600" />
              <span className="text-xs font-['Arimo:Bold',sans-serif] text-red-600 bg-red-100 px-2 py-1 rounded-full">
                Declined
              </span>
            </div>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mb-1">
              Rejected
            </p>
            <p className="font-['Arimo:Bold',sans-serif] text-4xl text-[#1d1912]">
              {reportData.rejected}
            </p>
          </div>
        </div>

        {/* Status Breakdown */}
        <div className="bg-gradient-to-br from-[#f3f3e6] to-white rounded-2xl p-6 border-2 border-[#d2a63c] mb-8">
          <h3 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912] mb-4">
            Application Status Breakdown
          </h3>
          <div className="grid grid-cols-6 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-2">
                <span className="font-['Arimo:Bold',sans-serif] text-lg text-blue-600">{reportData.applied}</span>
              </div>
              <p className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]">Applied</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-2">
                <span className="font-['Arimo:Bold',sans-serif] text-lg text-purple-600">{reportData.interview}</span>
              </div>
              <p className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]">Interview</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-2">
                <span className="font-['Arimo:Bold',sans-serif] text-lg text-orange-600">{reportData.exam}</span>
              </div>
              <p className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]">Exam</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                <span className="font-['Arimo:Bold',sans-serif] text-lg text-green-600">{reportData.hired}</span>
              </div>
              <p className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]">Hired</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center mx-auto mb-2">
                <span className="font-['Arimo:Bold',sans-serif] text-lg text-cyan-600">{reportData.reconsidered}</span>
              </div>
              <p className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]">Reconsidered</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-2">
                <span className="font-['Arimo:Bold',sans-serif] text-lg text-red-600">{reportData.rejected}</span>
              </div>
              <p className="font-['Arimo:Bold',sans-serif] text-xs text-[#1d1912]">Rejected</p>
            </div>
          </div>
        </div>

        {/* Hiring Success Rate */}
        <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 border border-green-200 mb-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <TrendingUp className="w-6 h-6 text-green-600" />
              <h3 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912]">
                Hiring Success Rate
              </h3>
            </div>
            <p className="font-['Arimo:Bold',sans-serif] text-6xl text-green-600 mb-2">
              {reportData.hiringRate}%
            </p>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/70">
              {reportData.hired} hired out of {reportData.totalApplications} total applications
            </p>
          </div>
        </div>

        {/* Additional Metrics */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border border-purple-200">
            <div className="text-center">
              <p className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]/60 mb-2">
                Interview Rate
              </p>
              <p className="font-['Arimo:Bold',sans-serif] text-4xl text-purple-600 mb-1">
                {reportData.interviewRate}%
              </p>
              <p className="font-['Arimo:Regular',sans-serif] text-xs text-[#1d1912]/60">
                {reportData.reachedInterview} reached interview
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-white rounded-xl p-6 border border-orange-200">
            <div className="text-center">
              <p className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]/60 mb-2">
                Exam Rate
              </p>
              <p className="font-['Arimo:Bold',sans-serif] text-4xl text-orange-600 mb-1">
                {reportData.examRate}%
              </p>
              <p className="font-['Arimo:Regular',sans-serif] text-xs text-[#1d1912]/60">
                {reportData.reachedExam} reached exam
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-white rounded-xl p-6 border border-red-200">
            <div className="text-center">
              <p className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]/60 mb-2">
                Rejection Rate
              </p>
              <p className="font-['Arimo:Bold',sans-serif] text-4xl text-red-600 mb-1">
                {reportData.rejectionRate}%
              </p>
              <p className="font-['Arimo:Regular',sans-serif] text-xs text-[#1d1912]/60">
                {reportData.rejected} rejected
              </p>
            </div>
          </div>
        </div>

        {/* Time Period Summary */}
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border border-blue-200">
          <h3 className="font-['Arimo:Bold',sans-serif] text-base text-[#1d1912] mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            Period Summary
          </h3>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="font-['Arimo:Regular',sans-serif] text-[#1d1912]/60">Report Period</p>
              <p className="font-['Arimo:Bold',sans-serif] text-[#1d1912] mt-1">{reportData.periodLabel}</p>
            </div>
            <div>
              <p className="font-['Arimo:Regular',sans-serif] text-[#1d1912]/60">Report Type</p>
              <p className="font-['Arimo:Bold',sans-serif] text-[#1d1912] mt-1">{getReportTypeLabel()}</p>
            </div>
            <div>
              <p className="font-['Arimo:Regular',sans-serif] text-[#1d1912]/60">Generated On</p>
              <p className="font-['Arimo:Bold',sans-serif] text-[#1d1912] mt-1">
                {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Other Available Reports */}
      <div>
        <h2 className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912] mb-4">
          Other Available Reports
        </h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-blue-100 p-4 rounded-2xl group-hover:bg-blue-200 transition-colors">
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <h3 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912] mb-2">
              Interview Schedule Report
            </h3>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/70 mb-4">
              View all scheduled interviews and attendance records
            </p>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-['Arimo:Bold',sans-serif] transition-colors w-full justify-center">
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-orange-100 p-4 rounded-2xl group-hover:bg-orange-200 transition-colors">
                <BarChart className="w-8 h-8 text-orange-600" />
              </div>
            </div>
            <h3 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912] mb-2">
              Exam Results Report
            </h3>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/70 mb-4">
              View examination results and passing rates
            </p>
            <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-['Arimo:Bold',sans-serif] transition-colors w-full justify-center">
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-green-100 p-4 rounded-2xl group-hover:bg-green-200 transition-colors">
                <Users className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h3 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912] mb-2">
              Hired Applicants Report
            </h3>
            <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/70 mb-4">
              View all hired applicants and their details
            </p>
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-['Arimo:Bold',sans-serif] transition-colors w-full justify-center">
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}