
import api from "./api";

export const getAdminDashboardStats = async () => {
  const response = await api.get("/admin/dashboard/stats");
  return response.data;
};

// Fetch students and search by username or email
export const getAdminStudents = async (search = "") => {
  const response = await api.get("/admin/students", {
    params: { search },
  });

  return response.data;
};

// Fetch individual student progress
export const getAdminStudentProgress = async (studentId) => {
  const response = await api.get(
    `/admin/students/${studentId}/progress`
  );

  return response.data;
};
