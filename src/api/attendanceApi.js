import axiosInstance from "./axiosInstance";

export const markAttendance = async (subjectId, photo) => {
  try {
    const formData = new FormData();
    formData.append("subjectId", subjectId);

    // Append image
    formData.append("file", {
      uri: photo.uri,
      name: photo.fileName || "photo.jpg",
      type: photo.type || "image/jpeg",
    });

    const res = await axiosInstance.post("/attendance/mark", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data;
  } catch (error) {
    console.error("Error marking attendance:", error);
    throw error;
  }
};
