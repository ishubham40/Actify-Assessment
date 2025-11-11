import React, { useState } from "react";
import "./profileForm.css"; // optional

const ProfileForm = () => {
  const [activeTab, setActiveTab] = useState("personal");

  return (
    <div style={{ padding: "20px" }}>
      {/* ✅ Navigation Tabs */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        {["personal", "education", "experience", "other"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              background: activeTab === tab ? "#f107a3" : "#7b2ff7",
              border: activeTab === tab ? "2px solid navy":"none",
              fontWeight: activeTab === tab ? "600" : "400",
              cursor: "pointer",
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* ✅ Header */}
      <div
        style={{
          background: "linear-gradient(to right, #7b2ff7, #f107a3)",
          padding: "15px 20px",
          borderRadius: "6px",
          color: "white",
          marginBottom: "25px",
        }}
      >
        <h2 style={{ marginBottom: "5px" }}>Personal Details</h2>
        <p>Make changes to your Profile Account here.</p>
      </div>

      {/* ✅ Tab Content */}
      {activeTab === "personal" && (
        <form className="profile-form">
          {/* Row 1 */}
          <div className="form-row">
            <div className="form-field">
              <label>First Name *</label>
              <input type="text" placeholder="Your first name" />
            </div>

            <div className="form-field">
              <label>Middle Name</label>
              <input type="text" placeholder="Enter middle name" />
            </div>

            <div className="form-field">
              <label>Last Name *</label>
              <input type="text" placeholder="Your last name" />
            </div>
          </div>

          {/* Row 2 */}
          <div className="form-row">
            <div className="form-field">
              <label>Email *</label>
              <input type="email" placeholder="example@email.com" />
            </div>

            <div className="form-field">
              <label>Phone *</label>
              <input type="text" placeholder="9876543210" />
            </div>
          </div>

          {/* Address */}
          <div className="form-row">
            <div className="form-field full">
              <label>Address *</label>
              <textarea placeholder="Enter your address" />
            </div>
          </div>

          {/* Row 4 */}
          <div className="form-row">
            <div className="form-field">
              <label>Pin Code *</label>
              <input type="text" />
            </div>

            <div className="form-field">
              <label>Country *</label>
              <input type="text" />
            </div>

            <div className="form-field">
              <label>State *</label>
              <input type="text" />
            </div>

            <div className="form-field">
              <label>City *</label>
              <input type="text" />
            </div>
          </div>

          {/* Submit Button */}
          <button className="submit-btn">Save Changes</button>
        </form>
      )}

      {/* ✅ Other Tabs Placeholder */}
      {activeTab === "education" && <h3>Education Section Coming Soon...</h3>}
      {activeTab === "experience" && <h3>Experience Section Coming Soon...</h3>}
      {activeTab === "other" && <h3>Other Section Coming Soon...</h3>}
    </div>
  );
};

export default ProfileForm;
