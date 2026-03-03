import axios, { AxiosError } from "axios";
import type { NavigateFunction } from "react-router-dom";

export const getUserData = async (navigate: NavigateFunction): Promise<any> => {
  const accessToken = localStorage.getItem("accessToken");

  try {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/user`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      withCredentials: true,
    });

    return res.data;
  } catch (error) {
    const err = error as AxiosError;
    if (err.response?.status === 401) {
      try {
        const refreshRes = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/refresh`,
          {},
          {
            withCredentials: true,
          },
        );

        const newAccessToken = refreshRes.data.accessToken;
        localStorage.setItem("accessToken", newAccessToken);

        return getUserData(navigate);
      } catch (refreshError) {
        const refreshErr = refreshError as AxiosError;
        if (refreshErr.response?.status === 401) {
          localStorage.removeItem("accessToken");
          console.log("Hello..");
          navigate("/login");
        }
      }
    }

    throw error;
  }
};
