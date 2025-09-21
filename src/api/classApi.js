import axiosInstance from "./axiosInstance";

// Get all classes
export const getClasses = async () => {
  const res = await axiosInstance.get("/classes");
  return res.data.classList;
};

// Get class details by ID
export const getClassById = async (id) => {
  const res = await axiosInstance.get(`/classes/${id}`);
  return res.data;
};

// Create a new class
export const createClass = async (classData) => {
  const res = await axiosInstance.post("/classes", classData);
  return res.data;
};
