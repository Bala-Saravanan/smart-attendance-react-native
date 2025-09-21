import axiosInstance from "./axiosInstance";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const registerTeacher = async ({ name, email, password }) => {
  try {
    const res = await axiosInstance.post("/users/teacher-register", {
      name,
      email,
      password,
      role: "teacher",
    });
    // await AsyncStorage.setItem("token", res.data.token);
    return res.data.user;
  } catch (error) {
    console.log(error);
    throw new Error(
      error.response?.data?.message || "Teacher Registration Failed!"
    );
  }
};

export const loginTeacher = async ({ email, password }) => {
  console.log("email: ", email);
  try {
    const res = await axiosInstance.post("/users/teacher-login", {
      email,
      password,
    });
    await AsyncStorage.setItem("token", res.data.token);
    // console.log("teacher: ", res.data.teacher);
    return res.data.teacher;
  } catch (error) {
    console.log(error);
    throw new Error(error.response?.data?.message || "Teacher Login Failed!");
  }
};

export const logoutTeacher = async () => {
  try {
    // await axiosInstance.get("/users/teacher-logout");
    await AsyncStorage.removeItem("token");
  } catch (error) {
    console.log(error);
    throw new Error(error.response?.data?.message || "Teacher Logout Failed!");
  }
};
