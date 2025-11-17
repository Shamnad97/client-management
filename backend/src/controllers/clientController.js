import pool from "../db/db.js";

export const createClient = async (req, res) => {
  try {
    const {
      business_entity,
      business_name,
      contact_name,
      contact_number,
      email,
      currency,
      client_custom_id,
      client_creation_date,
      gstin,
      gst_registration_type,
      address_line_1,
      address_line_2,
      state,
      pincode,
      gst_registration_date
    } = req.body;

    const query = `
      INSERT INTO clients (
        business_entity, business_name, contact_name, contact_number, email,
        currency, client_custom_id, client_creation_date, gstin,
        gst_registration_type, address_line_1, address_line_2, state, pincode,
        gst_registration_date
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
      RETURNING *;
    `;

    const values = [
      business_entity, business_name, contact_name, contact_number, email,
      currency, client_custom_id, client_creation_date, gstin,
      gst_registration_type, address_line_1, address_line_2, state, pincode,
      gst_registration_date
    ];

    const result = await pool.query(query, values);
    res.json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create client" });
  }
};

export const getClients = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM clients ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch clients" });
  }
};

export const getClientById = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM clients WHERE id=$1", [
      req.params.id,
    ]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch client" });
  }
};
