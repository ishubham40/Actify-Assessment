import React from "react";
import DataTable from "../components/dataTables";

const DashboardPage = () => {
  return (
    <div>
      <div
        style={{
          background: "linear-gradient(to right, #7b2ff7, #f107a3)",
          padding: "12px 20px",
          borderRadius: "6px",
          color: "white",
          marginBottom: "20px",
        }}
      >
        <h2>Account Lists</h2>
        <p>Here’s a list of your accounts.</p>
      </div>

      {/* ✅ Show the DataTable */}
      <DataTable />

    </div>
  );
};

export default DashboardPage;
