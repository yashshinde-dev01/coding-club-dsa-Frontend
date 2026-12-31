import { useEffect, useState } from "react";
import { getAdminDashboardStats } from "../services/adminService";
import Loader from "../components/common/Loader";
import StatsCard from "../components/dashboard/StatsCard";

function AdminStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true);
        setError("");

        const response = await getAdminDashboardStats();
        setStats(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to fetch admin statistics."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="bg-white border border-[#e9edf1] rounded-[10px] p-[20px]">
        <p className="text-[13px] text-red-600 font-semibold m-0">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-[22px]">
        <h1 className="text-[20px] tracking-[-0.4px] text-[#293646] font-bold m-0">
          Admin Stats
        </h1>
        <p className="text-[12px] text-[#8993a0] mt-[6px] mb-0">
          Overview of student participation in the 50-Day DSA Challenge.
        </p>
      </div>

      <div className="grid grid-cols-2 max-[580px]:grid-cols-1 gap-[13px]">
        <StatsCard
          label="Total registered students"
          value={stats?.totalRegisteredStudents ?? 0}
          note="Students registered on the platform"
        />

        <StatsCard
          label="Students started the sheet"
          value={stats?.studentsStartedSheet ?? 0}
          note="Students who started their DSA progress"
        />
      </div>
    </div>
  );
}

export default AdminStats;
