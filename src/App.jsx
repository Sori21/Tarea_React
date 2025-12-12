import React, { useEffect, useState } from "react";

export default function App() {
  const [countries, setCountries] = useState([]);
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("name");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch( "https://restcountries.com/v3.1/all?fields=name,flags,capital,currencies,languages,population");
        if (!res.ok) throw new Error("Error " + res.status);
        const data = await res.json();
        const normalized = data.map((c) => ({
          name: c.name?.common || "—",
          flag: c.flags?.svg || c.flags?.png || "",
          capital: Array.isArray(c.capital)
            ? c.capital.join(", ")
            : c.capital || "—",
          currencies: c.currencies
            ? Object.keys(c.currencies).join(", ")
            : "—",
          languages: c.languages
            ? Object.values(c.languages).join(", ")
            : "—",
          population: c.population || 0,
        }));
        setCountries(normalized);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);
  const filtered = countries
    .filter((c) => c.name.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "population") return b.population - a.population;
      return 0;
    });
  const indexLast = currentPage * itemsPerPage;
  const indexFirst = indexLast - itemsPerPage;
  const currentItems = filtered.slice(indexFirst, indexLast);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  return (
    <div className="container py-4">
      <nav className="navbar navbar-expand-lg shadow-sm mb-4"
        style={{ backgroundColor: "#f8c0d8" }}>
        <div className="container-fluid">
          <a className="navbar-brand fw-bold text-white" href="#"> 🌷🌎🎀 Actividad Final — API de Países </a>
          <div className="d-flex">
            <input className="form-control me-2" style={{ minWidth: 200 }} placeholder="Buscar país..." value={filter} onChange={(e) => { setFilter(e.target.value); setCurrentPage(1);}}/>
            <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="name">Nombre (A–Z)</option>
              <option value="population">Población (Mayor)</option>
            </select>
          </div>
        </div>
      </nav>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
        {currentItems.map((c) => (
          <div className="col" key={c.name}>
            <div className="card shadow-lg border-0"
              style={{ borderRadius: "18px" }}>
              <img src={c.flag} className="card-img-top" alt={`${c.name} flag`} style={{ height: 150, objectFit: "cover", borderRadius: "18px 18px 0 0" }}/>

              <div className="card-body">
                <h5 className="fw-bold text-center" style={{ color: "#c2185b" }}> {c.name} </h5>

                <p><strong>Capital:</strong> {c.capital}</p>
                <div className="d-flex justify-content-center">
                  <button className="btn btn-sm" style={{ backgroundColor: "#ff80ab", color: "white" }} onClick={() => setSelected(c)}> Ver más 🌎 </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <nav className="mt-4">
        <ul className="pagination justify-content-center">
          {Array.from({ length: totalPages }, (_, i) => (
            <li key={i} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
              <button className="page-link"  style={{ backgroundColor: currentPage === i + 1 ? "#ff80ab" : "white", color: currentPage === i + 1 ? "white" : "black" }} onClick={() => setCurrentPage(i + 1)} > {i + 1} </button>
            </li>
          ))}
        </ul>
      </nav>

      {selected && (
        <div className="modal show d-block" tabIndex={-1}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content" style={{ borderRadius: "20px" }}>
              <div className="modal-header" style={{ backgroundColor: "#f8bbd0" }}>
                <h5 className="modal-title fw-bold">{selected.name}</h5>
                <button type="button" className="btn-close" onClick={() => setSelected(null)} ></button>
              </div>
              <div className="modal-body d-flex justify-content-center mb-3">
                <img src={selected.flag} className="img-fluid mb-3 rounded" style={{ maxHeight: 200 }} />
                <ul className="list-group">
                  <li className="list-group-item"><strong>Capital:</strong> {selected.capital}</li>
                  <li className="list-group-item"><strong>Monedas:</strong> {selected.currencies}</li>
                  <li className="list-group-item"><strong>Idiomas:</strong> {selected.languages}</li>
                  <li className="list-group-item"><strong>Población:</strong> {selected.population.toLocaleString()}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-4 text-center text-muted small">
        Actividad Final — Facultad de Informatica Culiacán 💗
      </footer>
    </div>
  );
}
