import API from "../_api";
import message from "../_utilities/errorMessage";

export const showUser = async (id) => {
  try {
    const { data } = await API.get(`/users/${id}`);
    return data.data;
  } catch (error) {
    console.log(error);
    throw message(error);
  }
};
