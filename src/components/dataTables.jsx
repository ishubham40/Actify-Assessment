import React, { useState } from "react";
import * as XLSX from "xlsx";
import AddRecordForm from "./form.jsx";
import "./dataTables.css";

const DataTable = () => {
  const [data, setData] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", age: 28, city: "New York" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", age: 32, city: "Los Angeles" },
    { id: 3, name: "Michael Brown", email: "michael@example.com", age: 41, city: "Chicago" },
    { id: 4, name: "Emily Davis", email: "emily@example.com", age: 25, city: "Houston" },
    { id: 5, name: "David Wilson", email: "david@example.com", age: 30, city: "Miami" },
    { id: 6, name: "Sarah Johnson", email: "sarah@example.com", age: 27, city: "Seattle" },
    { id: 7, name: "Chris Lee", email: "chris@example.com", age: 33, city: "Boston" },
    { id: 8, name: "Rachel Green", email: "rachel@example.com", age: 29, city: "Denver" },
    { id: 9, name: "Robert White", email: "robert@example.com", age: 35, city: "Phoenix" },
    { id: 10, name: "Laura Black", email: "laura@example.com", age: 31, city: "San Diego" },
    { id: 11, name: "Kevin Parker", email: "kevin@example.com", age: 36, city: "Austin" },
    { id: 12, name: "Lisa Gray", email: "lisa@example.com", age: 26, city: "Dallas" },
    { id: 13, name: "Daniel King", email: "daniel@example.com", age: 40, city: "Atlanta" },
    { id: 14, name: "Megan Hall", email: "megan@example.com", age: 29, city: "San Jose" },
    { id: 15, name: "James Scott", email: "james@example.com", age: 45, city: "Portland" },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const rowsPerPage = 10;

  // ✅ Handle new record from child form
  const handleAddRecord = (record) => {
    const newRecord = {
      id: data.length + 1,
      ...record,
    };
    setData([...data, newRecord]);
  };

  // 🔍 Filter
  const filteredData = data.filter((row) =>
    Object.values(row).some((value) =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // 🔼 Sort
  const sortedData = React.useMemo(() => {
    if (!sortConfig.key) return filteredData;
    const sorted = [...filteredData].sort((a, b) => {
      const valA = a[sortConfig.key];
      const valB = b[sortConfig.key];
      if (typeof valA === "string") {
        return sortConfig.direction === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }
      return sortConfig.direction === "asc" ? valA - valB : valB - valA;
    });
    return sorted;
  }, [filteredData, sortConfig]);

  // 📄 Pagination
  const totalPages = Math.ceil(sortedData.length / rowsPerPage);
  const currentRows = sortedData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const requestSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key && prev.direction === "asc")
        return { key, direction: "desc" };
      else return { key, direction: "asc" };
    });
  };

  const getSortSymbol = (key) => {
    if (sortConfig.key !== key) return "↕";
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  // 💾 Export to Excel
  const handleExportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(sortedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "EmployeeData");
    XLSX.writeFile(workbook, "EmployeeData.xlsx");
  };

  return (
    <div>
      <h2>Employee Table</h2>

      {/* ✅ Form Component */}
      <AddRecordForm onAddRecord={handleAddRecord} />

      {/* Search + Export */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={handleSearchChange}
          style={{
            padding: "6px 10px",
            width: "200px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        <button onClick={handleExportExcel} style={{ backgroundColor: "green" }}>
          Download Excel
        </button>
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th onClick={() => requestSort("id")}>ID {getSortSymbol("id")}</th>
              <th onClick={() => requestSort("name")}>Name {getSortSymbol("name")}</th>
              <th onClick={() => requestSort("email")}>Email {getSortSymbol("email")}</th>
              <th onClick={() => requestSort("age")}>Age {getSortSymbol("age")}</th>
              <th onClick={() => requestSort("city")}>City {getSortSymbol("city")}</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.length > 0 ? (
              currentRows.map((row) => (
                <tr key={row.id}>
                  <td data-label="ID">{row.id}</td>
                  <td data-label="Name">{row.name}</td>
                  <td data-label="Email">{row.email}</td>
                  <td data-label="Age">{row.age}</td>
                  <td data-label="City">{row.city}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ marginTop: "10px", textAlign: "center" }}>
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span style={{ margin: "0 10px" }}>
          Page {currentPage} of {totalPages || 1}
        </span>
        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DataTable;
