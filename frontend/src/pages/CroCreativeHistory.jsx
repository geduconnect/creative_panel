import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function CroCreativeHistory() {
  const [creatives, setCreatives] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [name, setName] = useState("");
  const [igc_code, setIgcCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [filterType, setFilterType] = useState("name");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/api/cro/creatives-history`, {
        params: { page, name, igc_code, fromDate, toDate }
      });
      setCreatives(res.data.creatives || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      if (err.response?.status === 401) navigate("/cro/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page]);
  const handleFilteredDownload = () => {
    const params = new URLSearchParams({
      filterType,
      name,
      igc_code,
      fromDate,
      toDate,
    }).toString();

    window.open(
      `${api.defaults.baseURL}/api/cro/download-filtered?filterType=${filterType}&name=${name}&igc_code=${igc_code}&fromDate=${fromDate}&toDate=${toDate}`,
      "_blank"
    );
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this creative?")) return;
    await api.delete(`/api/cro/creative/${id}`);
    fetchData();
  };

  const downloadAll = () => {
    window.open(api.defaults.baseURL + "/api/cro/download-all", "_blank");
  };

  return (
    <div className="container">
      <h2 className="page-title">Creative History</h2>

      {/* FILTERS */}
      <div className="filter-row">

        {/* Dropdown */}
        <select
          value={filterType}
          onChange={(e) => {
            setFilterType(e.target.value);
            setName("");
            setIgcCode("");
            setFromDate("");
            setToDate("");
          }}
        >
          <option value="name">Filter by Name</option>
          <option value="igc">Filter by IGC</option>
          <option value="date">Filter by Date</option>
        </select>

        {/* Name Input */}
        {filterType === "name" && (
          <input
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        {/* IGC Input */}
        {filterType === "igc" && (
          <input
            placeholder="Enter IGC Code"
            value={igc_code}
            onChange={(e) => setIgcCode(e.target.value)}
          />
        )}

        {/* Date Picker */}
        {filterType === "date" && (
          <>
            <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
            <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
          </>
        )}

        <button onClick={() => { setPage(1); fetchData(); }}>Search</button>
        <button
          onClick={() => {
            setName("");
            setIgcCode("");
            setFromDate("");
            setToDate("");
            setPage(1);
            fetchData();
          }}
        >
          Reset
        </button>
        <button
          onClick={handleFilteredDownload}
          className="btn-secondary"
          style={{ marginLeft: "10px" }}
        >
          Download Filtered
        </button>

      </div>

      <button onClick={downloadAll} className="btn-primary" style={{ marginTop: "10px" }}>
        Download ZIP
      </button>

      {loading ? (
        <div className="loader">Loading...</div>
      ) : creatives.length === 0 ? (
        <p className="empty">No creatives found.</p>
      ) : (
        <table className="custom-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Preview</th>
              <th>User ID</th>
              <th>Username</th>
              <th>IGC Code</th>
              <th>Name</th>
              <th>Address</th>
              <th>Contact</th>
              <th>Date</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {creatives.map((item, idx) => (
              <tr key={item.id}>
                <td>{idx + 1 + (page - 1) * 10}</td>

                <td>
                  <a href={item.creative_url} target="_blank" rel="noreferrer">
                    <img src={item.creative_url} width="60" height="60" style={{ borderRadius: "6px" }} />
                  </a>
                </td>

                <td>{item.user_id}</td>              {/* NEW */}
                <td>{item.username || item.user_name || item.cro_name}</td>  {/* NEW — supports any key */}

                <td>{item.igc_code}</td>
                <td>{item.name}</td>
                <td className="truncate">{item.address}</td>
                <td className="truncate">{item.contact}</td>
                <td>{new Date(item.created_at).toLocaleString()}</td>
                <td>
                  <button onClick={() => handleDelete(item.id)}>🗑</button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      )}

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            Prev
          </button>
          <span>{page} / {totalPages}</span>
          <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}
