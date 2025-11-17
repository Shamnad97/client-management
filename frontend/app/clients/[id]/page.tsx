import { API_BASE_URL } from "@/lib/api";

type Client = {
  id: number;
  business_entity?: string;
  business_name?: string;
  contact_name?: string;
  contact_number?: string;
  email?: string;
  currency?: string;
  client_custom_id?: string;
  client_creation_date?: string;

  gstin?: string;
  gst_registration_type?: string;
  gst_registration_date?: string;

  address_line_1?: string;
  address_line_2?: string;
  state?: string;
  pincode?: string;
};

async function getClient(id: string): Promise<Client | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/clients/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    return await res.json();
  } catch (err) {
    return null;
  }
}

export default async function ClientDetails(
  props: { params: Promise<{ id: string }> }
) {
  // ⬅ FIX: unwrap params first
  const { id } = await props.params;

  const client = await getClient(id);

  if (!client) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Client not found</h1>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Client Details</h1>

      <div className="space-y-6 border p-6 rounded-lg shadow">

        {/* Business Info */}
        <section>
          <h2 className="text-xl font-semibold mb-2">Business Info</h2>
          <p><strong>Entity:</strong> {client.business_entity}</p>
          <p><strong>Business Name:</strong> {client.business_name}</p>
          <p><strong>Currency:</strong> {client.currency}</p>
          <p><strong>Client Custom ID:</strong> {client.client_custom_id}</p>
          <p><strong>Created:</strong> {client.client_creation_date}</p>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-xl font-semibold mb-2">Contact</h2>
          <p><strong>Contact Name:</strong> {client.contact_name}</p>
          <p><strong>Contact Number:</strong> {client.contact_number}</p>
          <p><strong>Email:</strong> {client.email}</p>
        </section>

        {/* GST Section */}
        <section>
          <h2 className="text-xl font-semibold mb-2">GST Details</h2>
          <p><strong>GSTIN:</strong> {client.gstin}</p>
          <p><strong>Registration Type:</strong> {client.gst_registration_type}</p>
          <p><strong>Registration Date:</strong> {client.gst_registration_date}</p>
        </section>

        {/* Address */}
        <section>
          <h2 className="text-xl font-semibold mb-2">Address</h2>
          <p><strong>Address Line 1:</strong> {client.address_line_1}</p>
          <p><strong>Address Line 2:</strong> {client.address_line_2}</p>
          <p><strong>State:</strong> {client.state}</p>
          <p><strong>Pincode:</strong> {client.pincode}</p>
        </section>

      </div>
    </div>
  );
}
