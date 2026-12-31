
import { useEffect, useState } from "react";
import {
  getAdminStudents,
  getAdminStudentProgress,
} from "../services/adminService";
import Loader from "../components/common/Loader";

function StudentManagement() {
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentProgress, setStudentProgress] = useState(null);
  const [progressLoading, setProgressLoading] = useState(false);
  const [progressError, setProgressError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStudents();
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  async function fetchStudents() {
    try {
      setLoading(true);
      setError("");

      const response = await getAdminStudents(search);
      setStudents(response.data.students || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to fetch students."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleViewProgress(student) {
    try {
      setSelectedStudent(student);
      setStudentProgress(null);
      setProgressError("");
      setProgressLoading(true);

      const response = await getAdminStudentProgress(student._id);
      setStudentProgress(response.data);
    } catch (err) {
      setProgressError(
        err.response?.data?.message ||
          "Unable to fetch student progress."
      );
    } finally {
      setProgressLoading(false);
    }
  }

  function closeProgress() {
    setSelectedStudent(null);
    setStudentProgress(null);
    setProgressError("");
  }

  return (
    <div>
      <div className="mb-[22px]">
        <h1 className="text-[20px] tracking-[-0.4px] text-[#293646] font-bold m-0">
          Student Management
        </h1>

        <p className="text-[12px] text-[#8993a0] mt-[6px] mb-0">
          Search students and monitor their challenge progress.
        </p>
      </div>

      {/* Search */}
      <div className="mb-[18px]">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by username or email..."
          className="w-full max-w-[460px] px-[14px] py-[12px] border border-[#e2e7ed] rounded-[8px] text-[13px] outline-none focus:border-[#426b9e]"
        />
      </div>

      {/* Student List */}
      <div className="bg-white border border-[#e9edf1] rounded-[10px] overflow-hidden">
        <div className="px-[18px] py-[15px] border-b border-[#edf0f3]">
          <h2 className="text-[14px] font-bold text-[#293646] m-0">
            Registered Students
          </h2>

          <p className="text-[11px] text-[#8993a0] mt-[4px] mb-0">
            {students.length} students found
          </p>
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <p className="text-[13px] text-red-600 p-[18px]">
            {error}
          </p>
        ) : students.length === 0 ? (
          <p className="text-[13px] text-[#8993a0] p-[18px]">
            No students found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#f8f9fb] text-[11px] text-[#7e8996]">
                  <th className="px-[18px] py-[13px] font-semibold">
                    Username
                  </th>
                  <th className="px-[18px] py-[13px] font-semibold">
                    Email
                  </th>
                  <th className="px-[18px] py-[13px] font-semibold">
                    Goldie Coins
                  </th>
                  <th className="px-[18px] py-[13px] font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr
                    key={student._id}
                    className="border-t border-[#edf0f3]"
                  >
                    <td className="px-[18px] py-[14px] text-[12px] font-semibold text-[#303b48]">
                      {student.username}
                    </td>

                    <td className="px-[18px] py-[14px] text-[12px] text-[#66717e]">
                      {student.email}
                    </td>

                    <td className="px-[18px] py-[14px] text-[12px] font-semibold text-[#303b48]">
                      {student.coins ?? 0}
                    </td>

                    <td className="px-[18px] py-[14px]">
                      <button
                        type="button"
                        onClick={() => handleViewProgress(student)}
                        className="border-0 rounded-[6px] bg-[#edf2f8] text-[#29496f] px-[12px] py-[8px] text-[11px] font-semibold cursor-pointer hover:bg-[#e1eaf4]"
                      >
                        View Progress
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Temporary Debug Message */}
      <p className="text-[12px] text-red-600 mt-[12px]">
        Selected student: {selectedStudent?.username || "None"}
      </p>

      {/* Individual Student Progress */}
      {selectedStudent && (
        <div className="mt-[22px] bg-white border border-[#e9edf1] rounded-[10px] overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-[18px] py-[15px] border-b border-[#edf0f3]">
            <div>
              <h2 className="text-[15px] font-bold text-[#293646] m-0">
                {selectedStudent.username}'s Progress
              </h2>

              <p className="text-[11px] text-[#8993a0] mt-[4px] mb-0">
                {selectedStudent.email}
              </p>
            </div>

            <button
              type="button"
              onClick={closeProgress}
              className="border border-[#e2e7ed] bg-white rounded-[6px] px-[12px] py-[7px] text-[11px] text-[#66717e] cursor-pointer"
            >
              Close
            </button>
          </div>

          {progressLoading ? (
            <Loader />
          ) : progressError ? (
            <p className="text-[13px] text-red-600 p-[18px]">
              {progressError}
            </p>
          ) : studentProgress ? (
            <div className="p-[18px]">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-[12px]">
                {[
                  {
                    label: "Completed Days",
                    value: `${studentProgress.completedDays}/50`,
                  },
                  {
                    label: "Completion",
                    value: `${studentProgress.completionPercentage}%`,
                  },
                  {
                    label: "Compulsory Solved",
                    value: studentProgress.compulsoryQuestionsSolved,
                  },
                  {
                    label: "Optional Solved",
                    value: studentProgress.optionalQuestionsSolved,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#f7f9fb] border border-[#edf0f3] rounded-[8px] p-[14px]"
                  >
                    <p className="text-[10px] text-[#8993a0] m-0">
                      {item.label}
                    </p>

                    <strong className="block text-[19px] text-[#293646] mt-[7px]">
                      {item.value}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="mt-[24px]">
                <h3 className="text-[13px] font-bold text-[#293646] mb-[12px]">
                  Day-wise Progress
                </h3>

                <div className="grid grid-cols-5 sm:grid-cols-10 gap-[8px]">
                  {studentProgress.dayProgress.map((day) => (
                    <div
                      key={day.day}
                      title={
                        day.completed
                          ? `Day ${day.day}: ${day.questionTitle || "Completed"}`
                          : `Day ${day.day}: Not completed`
                      }
                      className={`rounded-[7px] py-[10px] text-center border text-[11px] font-semibold ${
                        day.completed
                          ? "bg-[#edf5ef] border-[#d5e8da] text-[#39764b]"
                          : "bg-[#f7f8fa] border-[#edf0f3] text-[#8993a0]"
                      }`}
                    >
                      {day.day}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

export default StudentManagement;
