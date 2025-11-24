export default function Dashboard() {
  return (
    <div>
      <h1 style={{ fontSize: 28, fontWeight: 600 }}>Dashboard</h1>

      <div className="cards">
        <div className="card">
          <h3>Total Students</h3>
          <p>120</p>
        </div>
        <div className="card">
          <h3>New Admissions</h3>
          <p>32</p>
        </div>
        <div className="card">
          <h3>Courses</h3>
          <p>18</p>
        </div>
      </div>
    </div>
  );
}
