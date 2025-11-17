"use client";

import { useState } from "react";
import { API_BASE_URL } from "@/lib/api";

export default function AddClientPage() {
  type FormState = Record<string, string>;

  const [loadingGST, setLoadingGST] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<FormState>({});
  const [gstData, setGstData] = useState<Record<string, string> | null>(null);

  const validateForm = () => {
    if (!form.business_name) return "Business Name is required";
    if (!form.contact_number) return "Contact Number is required";
    if (!form.email) return "Email is required";
    return null;
  };

  const updateField = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const fetchGST = async () => {
    setLoadingGST(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/gst/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gstin: form.gstin }),
      });

      const data = await res.json();
      setGstData(data);

      // auto-fill fields
      updateField("gst_registration_type", data.registration_type || "");
      updateField("address_line_1", data.address_line_1 || "");
      updateField("state", data.state || "");
      updateField("pincode", data.pincode || "");
    } catch (err) {
      alert("GST fetch failed!");
    } finally {
      setLoadingGST(false);
    }
  };

  const saveClient = async () => {
    const error = validateForm();
    if (error) {
      alert(error);
      return;
    }

    setSaving(true);

    try {
      await fetch(`${API_BASE_URL}/api/clients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      alert("Client saved!");
    } catch (err) {
      alert("Failed to save client!");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Client</h1>

      <div className="space-y-4">
        <input
          placeholder="Business Entity"
          className="w-full border p-2"
          onChange={(e) => updateField("business_entity", e.target.value)}
        />

        <input
          placeholder="Business Name"
          className="w-full border p-2"
          onChange={(e) => updateField("business_name", e.target.value)}
        />

        <input
          placeholder="Contact Name"
          className="w-full border p-2"
          onChange={(e) => updateField("contact_name", e.target.value)}
        />

        <input
          placeholder="Contact Number"
          className="w-full border p-2"
          onChange={(e) => updateField("contact_number", e.target.value)}
        />

        <input
          placeholder="Email"
          className="w-full border p-2"
          onChange={(e) => updateField("email", e.target.value)}
        />

        <input
          placeholder="Currency"
          className="w-full border p-2"
          onChange={(e) => updateField("currency", e.target.value)}
        />

        <input
          placeholder="Client Custom ID"
          className="w-full border p-2"
          onChange={(e) => updateField("client_custom_id", e.target.value)}
        />

        {/* GSTIN */}
        <div className="flex gap-2">
          <input
            placeholder="GSTIN"
            className="flex-1 border p-2"
            onChange={(e) => updateField("gstin", e.target.value)}
          />

          <button
            onClick={fetchGST}
            disabled={loadingGST}
            className={`px-4 py-2 text-white rounded ${
              loadingGST ? "bg-gray-400" : "bg-green-600"
            }`}
          >
            {loadingGST ? "Fetching..." : "Fetch GST"}
          </button>
        </div>

        {/* Auto-filled GST Data */}
        {gstData && (
          <div className="border p-3 bg-gray-100">
            <p>State: {gstData.state}</p>
            <p>Pincode: {gstData.pincode}</p>
            <p>Registration Type: {gstData.registration_type}</p>
          </div>
        )}

        <button
          onClick={saveClient}
          disabled={saving}
          className={`w-full py-2 text-white rounded ${
            saving ? "bg-gray-400" : "bg-blue-600"
          }`}
        >
          {saving ? "Saving..." : "Save Client"}
        </button>
      </div>
    </div>
  );
}
