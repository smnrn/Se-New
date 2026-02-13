import { useState, useEffect } from "react";
import { Users, Clock, CheckCircle, XCircle, Calendar, FileText, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";

interface DashboardStats {
  totalApplicants: number;
  pending: number;
  approved: number;
  rejected: number;
  upcomingInterviews: number;
  upcomingExams: number;
}

export function DashboardOverview() {
  const [applicantsData, setApplicantsData] = useState<any[]>([]);
  const [upcomingInterviews, setUpcomingInterviews] = useState<any[]>([]);
  const [recentApplications, setRecentApplications] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch applicants data from API
        const data = await applicantStore.getApplicants();
        setApplicantsData(data);

        // Extract upcoming interviews from applicants with interview schedules
        const interviews = data
          .filter((app: any) => app.interviewSchedule && app.status === 'INTERVIEW')
          .map((app: any) => ({
            date: new Date(app.interviewSchedule.dateTime).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            }),
            applicantName: app.name,
            dateTime: app.interviewSchedule.dateTime,
          }));
        
        // Group interviews by date
        const groupedInterviews = interviews.reduce((acc: any, interview: any) => {
          const existingDate = acc.find((item: any) => item.date === interview.date);
          if (existingDate) {
            existingDate.applicants.push(interview.applicantName);
            existingDate.count++;
          } else {
            acc.push({
              date: interview.date,
              count: 1,
              applicants: [interview.applicantName],
            });
          }
          return acc;
        }, []);

        setUpcomingInterviews(groupedInterviews);

        // Get recent applications (last 5 sorted by date)
        const recent = [...data]
          .sort((a: any, b: any) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime())
          .slice(0, 5)
          .map((app: any) => ({
            name: app.name,
            date: new Date(app.appliedDate).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: '2-digit', 
              day: '2-digit' 
            }),
            status: app.status,
          }));
        
        setRecentApplications(recent);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };
    fetchData();
  }, []);

  const stats = getDashboardStats(applicantsData);
  const statusCounts = getStatusCounts(applicantsData);
  
  const statsData = [
    { label: "Total Applicants", value: stats.totalApplicants, icon: Users, color: "#d2a63c", bgColor: "#fef3c7" },
    { label: "Pending Approval", value: stats.pendingApproval, icon: Clock, color: "#3b82f6", bgColor: "#dbeafe" },
    { label: "For Interview", value: stats.forInterview, icon: CheckCircle, color: "#8b5cf6", bgColor: "#ede9fe" },
    { label: "Hired", value: stats.hired, icon: UserCheck, color: "#10b981", bgColor: "#d1fae5" },
  ];

  const pieData = [
    { name: "Exam", value: statusCounts.exam, color: "#9333ea" },
    { name: "Interview", value: statusCounts.interview, color: "#f59e0b" },
    { name: "Applied", value: statusCounts.applied, color: "#3b82f6" },
    { name: "Hired", value: statusCounts.hired, color: "#10b981" },
    { name: "Reconsidered", value: statusCounts.reconsidered, color: "#06b6d4" },
    { name: "Rejected", value: statusCounts.rejected, color: "#ef4444" },
  ];

  const totalApplicants = stats.totalApplicants;
  const reachedInterview = statusCounts.interview + statusCounts.exam + statusCounts.hired + statusCounts.rejected;
  const hiringRate = totalApplicants > 0 ? ((stats.hired / totalApplicants) * 100).toFixed(0) : "0";
  const interviewRate = totalApplicants > 0 ? ((reachedInterview / totalApplicants) * 100).toFixed(0) : "0";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-['Arimo:Bold',sans-serif] text-3xl text-[#1d1912]">
            Dashboard Overview
          </h1>
          <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mt-1">
            Welcome back! Here's what's happening with your recruitment.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border-2 border-[#d2a63c]">
          <Calendar className="w-5 h-5 text-[#d2a63c]" />
          <span className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity" 
                   style={{ backgroundColor: stat.color, transform: 'translate(25%, -25%)' }} />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl" style={{ backgroundColor: stat.bgColor }}>
                    <Icon className="w-6 h-6" style={{ color: stat.color }} />
                  </div>
                </div>
                <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mb-1">
                  {stat.label}
                </p>
                <p className="font-['Arimo:Bold',sans-serif] text-4xl text-[#1d1912]">
                  {stat.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Applicant Status Distribution */}
        <div className="col-span-2 bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-['Arimo:Bold',sans-serif] text-xl text-[#1d1912]">
                Applicant Status Distribution
              </h2>
              <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mt-1">
                Overview of all applicant statuses
              </p>
            </div>
          </div>
          
          <div className="w-full" style={{ height: '340px' }}>
            <ResponsiveContainer width="100%" height={340}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="45%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={110}
                  fill="#8884d8"
                  dataKey="value"
                  strokeWidth={2}
                  stroke="#fff"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  iconType="circle"
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Upcoming Interviews */}
          <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 border border-purple-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912]">
                Upcoming Interviews
              </h2>
              <div className="bg-purple-100 p-2 rounded-lg">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
            </div>
            <div className="space-y-3">
              {upcomingInterviews.map((interview, index) => (
                <div key={index} className="bg-white rounded-xl p-4 border border-purple-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-purple-600"></div>
                    <p className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                      {interview.date}
                    </p>
                  </div>
                  <p className="font-['Arimo:Regular',sans-serif] text-xs text-[#1d1912]/70 ml-4">
                    {interview.count} applicants scheduled
                  </p>
                  <div className="mt-3 ml-4 space-y-1">
                    {interview.applicants.map((name, idx) => (
                      <p key={idx} className="font-['Arimo:Regular',sans-serif] text-xs text-purple-600">
                        • {name}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
              <div className="bg-white rounded-xl p-3 border border-purple-100 mt-3">
                <p className="font-['Arimo:Bold',sans-serif] text-sm text-purple-600 text-center">
                  Total: {upcomingInterviews.reduce((acc, i) => acc + i.count, 0)} scheduled
                </p>
              </div>
            </div>
          </div>

          {/* Recent Applications */}
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border border-blue-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-['Arimo:Bold',sans-serif] text-lg text-[#1d1912]">
                Recent Applications
              </h2>
              <div className="bg-blue-100 p-2 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="space-y-3">
              {recentApplications.map((app, index) => (
                <div key={index} className="bg-white rounded-xl p-4 border border-blue-100 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-['Arimo:Bold',sans-serif] text-sm text-[#1d1912]">
                        {app.name}
                      </p>
                      <p className="font-['Arimo:Regular',sans-serif] text-xs text-[#1d1912]/70 mt-1">
                        {app.date}
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-['Arimo:Bold',sans-serif] rounded-full">
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
              <button className="w-full font-['Arimo:Bold',sans-serif] text-sm text-blue-600 hover:text-blue-700 bg-white hover:bg-blue-50 py-2 rounded-xl border border-blue-100 transition-colors">
                View All Applications →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 border border-green-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mb-1">
                Hiring Success Rate
              </p>
              <p className="font-['Arimo:Bold',sans-serif] text-3xl text-[#1d1912]">
                {hiringRate}%
              </p>
              <p className="font-['Arimo:Regular',sans-serif] text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {stats.hired} hired out of {totalApplicants} total
              </p>
            </div>
            <div className="bg-green-100 p-4 rounded-2xl">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 border border-orange-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mb-1">
                Interview Rate
              </p>
              <p className="font-['Arimo:Bold',sans-serif] text-3xl text-[#1d1912]">
                {interviewRate}%
              </p>
              <p className="font-['Arimo:Regular',sans-serif] text-xs text-orange-600 mt-1">
                {reachedInterview} reached interview
              </p>
            </div>
            <div className="bg-orange-100 p-4 rounded-2xl">
              <ClipboardList className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-6 border border-red-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-['Arimo:Regular',sans-serif] text-sm text-[#1d1912]/60 mb-1">
                Rejection Rate
              </p>
              <p className="font-['Arimo:Bold',sans-serif] text-3xl text-[#1d1912]">
                {statusCounts.rejected > 0 ? ((statusCounts.rejected / totalApplicants) * 100).toFixed(0) : "0"}%
              </p>
              <p className="font-['Arimo:Regular',sans-serif] text-xs text-red-600 mt-1 flex items-center gap-1">
                <TrendingDown className="w-3 h-3" />
                {statusCounts.rejected} rejected
              </p>
            </div>
            <div className="bg-red-100 p-4 rounded-2xl">
              <TrendingDown className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}