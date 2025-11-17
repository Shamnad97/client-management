import express from "express";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

const BASE_URL = "https://api.mastergst.com";

// 🔐 Get MasterGST Auth Token
async function getMasterGSTAuth() {
  const res = await fetch(`${BASE_URL}/oauth/access_token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: process.env.MASTER_GST_USERNAME,
      password: process.env.MASTER_GST_PASSWORD,
    }),
  });

//   const data = await res.json();
    const text = await res.text();
    console.log("Raw Auth Response →", text);

    let data;
    try {
    data = JSON.parse(text);
    } catch (err) {
    throw new Error("HTML received instead of JSON");
    }


  if (!data.access_token) {
    console.error("❌ Auth token missing:", data);
    throw new Error("Auth token missing");
  }

  return data.access_token;
}

// 🔍 GST VERIFY ROUTE
router.post("/verify", async (req, res) => {
  const { gstin } = req.body;
  console.log("➡️ Incoming GST Request:", gstin);

  try {
    const authtoken = await getMasterGSTAuth();
    console.log("✔ Auth token received");

    const gstRes = await fetch(`${BASE_URL}/gst/public/search/gstin/${gstin}`, {
      headers: {
        authtoken,
        "Content-Type": "application/json",
      },
    });

    const body = await gstRes.text();
    console.log("➡️ MasterGST Response:", body);

    if (!gstRes.ok) {
      return res.status(500).json({
        error: "Failed to fetch GST details",
        detail: body,
      });
    }

    const gstData = JSON.parse(body);

    const result = {
      gstin: gstData.gstin,
      registration_type: gstData.registration_type,
      address_line_1: gstData.pradr?.addr?.bnm,
      address_line_2: gstData.pradr?.addr?.st,
      state: gstData.pradr?.addr?.stcd,
      pincode: gstData.pradr?.addr?.pncd,
      business_name: gstData.lgnm,
    };

    return res.json(result);
  } catch (err) {
    console.error("❌ GST Lookup ERROR:", err);
    return res.status(500).json({ error: "GST lookup failed" });
  }
});

export default router;
