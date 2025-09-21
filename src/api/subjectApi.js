import axiosInstance from "./axiosInstance";

// Fetch all subjects
export const getSubjects = async () => {
  try {
    const res = await axiosInstance.get("/subjects");
    console.log("Subjects: ", res.data.subjects);
    return res.data.subjects; // list of subjects
  } catch (err) {
    console.error("Error fetching subjects:", err);
    throw err;
  }
};

export const getSubjectById = async (subjectId, classId) => {
  try {
    const res = await axiosInstance.get(`/subjects/${subjectId}`, {
      params: { classId },
    });
    console.log(res.data);
    return res.data;
  } catch (error) {
    console.error("Error fetching subject data:", error);
    throw error;
  }
};

export const addSubject = async ({ name, teacher, periodTime, classId }) => {
  try {
    const res = await axiosInstance.post("/subjects", {
      name,
      teacher,
      periodTime,
      classId,
    });
    return res.data;
  } catch (error) {
    console.error("Error adding subject:", error);
    throw error;
  }
};
