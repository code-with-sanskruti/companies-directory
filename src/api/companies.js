export const fetchCompanies = async () => {
  const res = await fetch("http://localhost:5000/api/companies");
  if (!res.ok) throw new Error("Failed to load companies");
  return await res.json();
};
