import API from "../_api";
import message from "../_utilities/errorMessage";

export const getProducts = async (filters) => {
  try {
    const queryParams = new URLSearchParams(filters).toString();

    const { data } = await API.get(`/products?${queryParams}`);

    return data.data;
  } catch (error) {
    console.log(error);
    throw message(error);
  }
};
