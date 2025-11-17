import axios from "axios";

export const fetchGstData = async (gstin) => {
  const response = await axios.post(process.env.GST_API_ENDPOINT, {
    gstin
  }, {
    auth: {
      username: process.env.GST_API_USER,
      password: process.env.GST_API_PASS
    }
  });

  return response.data;
};
