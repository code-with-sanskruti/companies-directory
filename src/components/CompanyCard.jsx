// src/components/CompanyCard.jsx
import React from "react";

export default function CompanyCard({ company }) {
  return (
    <div style={{
      background: "#fff",
      color: "#000",
      borderRadius: 10,
      padding: 18,
      boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
      border: "1px solid rgba(0,0,0,0.06)"
    }}>
      <h2 style={{ margin: 0, fontSize: 22 }}>{company.name}</h2>

      <p style={{ marginTop: 12, marginBottom: 6 }}>
        <strong>Industry:</strong> {company.industry}
      </p>

      <p style={{ margin: "6px 0" }}>
        <strong>Location:</strong> {company.location}
      </p>

      <p style={{ margin: "6px 0" }}>
        <strong>Size:</strong> {company.size}
      </p>

      <p style={{ margin: "6px 0 12px 0" }}>
        <strong>Founded:</strong> {company.founded}
      </p>

      <a href={company.website} target="_blank" rel="noreferrer" style={{ color: "#4b63ff" }}>
        Visit Website
      </a>
    </div>
  );
}
