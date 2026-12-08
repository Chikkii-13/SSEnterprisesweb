
import React, { useState } from "react";
import "./Profile.css";
import Footer from "../components/Footer";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const user = JSON.parse(
    localStorage.getItem("ssCurrentUser") || "null"
  );

  const [profile, setProfile] = useState({
    fullName: user?.fullName || user?.name || "",
    email: user?.email || "",
    mobile: user?.mobile || "",
    emergency: user?.emergencyContact || user?.emergency || "",
    address: user?.address || "",
    city: user?.city || "",
    pincode: user?.pincode || ""
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    const updatedUser = {
      ...user,
      fullName: profile.fullName,
      name: profile.fullName,
      email: profile.email,
      mobile: profile.mobile,
      emergencyContact: profile.emergency,
      address: profile.address,
      city: profile.city,
      pincode: profile.pincode
    };

    localStorage.setItem(
      "ssCurrentUser",
      JSON.stringify(updatedUser)
    );

    setIsEditing(false);
    alert("Profile updated locally. Backend saving is not connected yet.");
  };

  return (
    <div className="profile-page">

      <div className="profile-header">
        <div>
          <h1>My Profile</h1>
          <p>Manage your personal information and account details.</p>
        </div>
      </div>

      <div className="profile-main">

        <div className="profile-sidebar">
          <div className="profile-avatar">
            {(profile.fullName || "C").charAt(0).toUpperCase()}
          </div>

          <h2>{profile.fullName || "Customer"}</h2>
          <p>{profile.email || "No email available"}</p>

          <div className="profile-account">
            <span>Account Type</span>
            <strong>Customer</strong>
          </div>
        </div>

        <div className="profile-content">

          <div className="profile-section-header">
            <div>
              <h2>Personal Information</h2>
              <p>Update your personal details below.</p>
            </div>

            <button
              className="profile-edit-btn"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? "Cancel" : "Edit Profile"}
            </button>
          </div>

          <div className="profile-form">

            <div className="profile-field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                disabled
              />
            </div>

            <div className="profile-field">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="mobile"
                value={profile.mobile}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>Emergency Contact</label>
              <input
                type="tel"
                name="emergency"
                value={profile.emergency}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field full-width">
              <label>Address</label>
              <textarea
                name="address"
                value={profile.address}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>City</label>
              <input
                type="text"
                name="city"
                value={profile.city}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>PIN Code</label>
              <input
                type="text"
                name="pincode"
                value={profile.pincode}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

          </div>

          {isEditing && (
            <div className="profile-save">
              <button onClick={handleSave}>
                Save Changes
              </button>
            </div>
          )}

          <div className="password-section">
            <h2>Security Settings</h2>
            <p>Keep your account secure with a strong password.</p>

            <button
              className="password-btn"
              onClick={() =>
                alert("Change password feature will be connected with backend later.")
              }
            >
              Change Password
            </button>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Profile;
