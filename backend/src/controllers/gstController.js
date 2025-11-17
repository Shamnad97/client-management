import { fetchGstData } from "../services/gstService.js";

export const getGstInfo = async (req, res) => {
  const { gstin } = req.body;

  try {
    const data = await fetchGstData(gstin);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "GST Fetch Failed" });
  }
};
