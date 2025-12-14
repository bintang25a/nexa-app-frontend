import API from "../_api";
import message from "../_utilities/errorMessage";

// Fungsi Login
export const login = async (data) => {
  try {
    const response = await API.post("/login", data);
    const user = response.data.data;
    const token = user.token;

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return token;
  } catch (error) {
    console.log(error);
    throw message(error);
  }
};

// Fungsi Register
export const register = async (data) => {
  try {
    const response = await API.post("/register", data);
    const user = response.data.data;

    localStorage.setItem("customer_id", user.customer_id);

    return user;
  } catch (error) {
    console.log(error);
    throw message(error);
  }
};

// Fungsi Logout
export const logout = async () => {
  try {
    const response = await API.delete("/logout");

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    return response.data;
  } catch (error) {
    console.log(error);
    throw message(error);
  }
};

export const isAuthenticated = async () => {
  const user = (await JSON.parse(localStorage.getItem("user"))) || [];
  const token = localStorage.getItem("token");

  if (user.length < 1 || !token) {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    return false;
  }

  return true;
};
