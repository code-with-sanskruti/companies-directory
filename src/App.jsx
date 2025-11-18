/* eslint-disable */
import React, { useEffect, useMemo, useState } from "react";
import { fetchCompanies } from "./api/companies";
import CompanyCard from "./components/CompanyCard";
import Pagination from "./components/Pagination";

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // filters / sorting / pagination state
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");
  const [location, setLocation] = useState("");
  const [sortBy, setSortBy] = useState(""); // "", name-asc, name-desc, founded-asc, founded-desc
  const [page, setPage] = useState(1);
  const pageSize = 4;

  useEffect(() => {
    setLoading(true);
    fetchCompanies()
      .then(data => {
        setCompanies(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || "Failed to load");
        setLoading(false);
      });
  }, []);

  // when filters/sort change, reset to page 1
  useEffect(() => {
    setPage(1);
  }, [search, industry, location, sortBy]);

  // filtered + sorted (memoized)
  const filteredSorted = useMemo(() => {
    let arr = companies.slice();

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      arr = arr.filter(c => c.name.toLowerCase().includes(q));
    }

    if (industry) arr = arr.filter(c => c.industry === industry);
    if (location) arr = arr.filter(c => c.location === location);

    if (sortBy) {
      if (sortBy === "name-asc") arr.sort((a, b) => a.name.localeCompare(b.name));
      if (sortBy === "name-desc") arr.sort((a, b) => b.name.localeCompare(a.name));
      if (sortBy === "founded-asc") arr.sort((a, b) => a.founded - b.founded);
      if (sortBy === "founded-desc") arr.sort((a, b) => b.founded - a.founded);
    }

    return arr;
  }, [companies, search, industry, location, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredSorted.length / pageSize));
  const paged = filteredSorted.slice((page - 1) * pageSize, page * pageSize);

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>Error: {error}</div>;

  // gather unique industries & locations for dropdowns
  const industries = Array.from(new Set(companies.map(c => c.industry))).sort();
  const locations = Array.from(new Set(companies.map(c => c.location))).sort();

  return (
    <div style={{ padding: 20, maxWidth: 1100, margin: "0 auto" }}>
      <h1 style={{ fontSize: 44, marginBottom: 8 }}>Companies Directory</h1>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 18 }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name..."
          style={{ padding: 10, minWidth: 260 }}
        />

        <select value={industry} onChange={e => setIndustry(e.target.value)} style={{ padding: 10 }}>
          <option value="">All Industries</option>
          {industries.map(i => <option key={i} value={i}>{i}</option>)}
        </select>

        <select value={location} onChange={e => setLocation(e.target.value)} style={{ padding: 10 }}>
          <option value="">All Locations</option>
          {locations.map(l => <option key={l} value={l}>{l}</option>)}
        </select>

        <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: 10 }}>
          <option value="">Sort</option>
          <option value="name-asc">Name A → Z</option>
          <option value="name-desc">Name Z → A</option>
          <option value="founded-asc">Founded ↑</option>
          <option value="founded-desc">Founded ↓</option>
        </select>

        <button onClick={() => { setSearch(""); setIndustry(""); setLocation(""); setSortBy(""); setPage(1); }}>
          Reset
        </button>
      </div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: 18
      }}>
        {paged.length === 0 ? (
          <div>No companies found.</div>
        ) : (
          paged.map(c => <CompanyCard key={c.id} company={c} />)
        )}
      </div>

      {/* Pagination */}
      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </div>
  );
}
