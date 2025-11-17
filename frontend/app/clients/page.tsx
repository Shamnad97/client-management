"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { API_BASE_URL } from "@/lib/api";

type Client = {
  id: number;
  business_name: string;
  contact_name?: string;
  email?: string;
  gstin?: string;
};

export default function ClientsPage() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/clients`)
      .then((res) => res.json())
      .then((data) => setClients(data));
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Clients</h1>
        <Link
          href="/clients/add"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Add Client
        </Link>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Business Name</th>
            <th className="p-2 border">Contact Person</th>
            <th className="p-2 border">GSTIN</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {/* {clients.map((client: any) => ( */}
          {clients.map((client: Client) => (
            <tr key={client.id}>
              <td className="p-2 border">{client.id}</td>
              <td className="p-2 border">{client.business_name}</td>
              <td className="p-2 border">{client.contact_name}</td>
              <td className="p-2 border">{client.gstin}</td>
              <td className="p-2 border">
                <Link
                  href={`/clients/${client.id}`}
                  className="text-blue-700 underline"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
