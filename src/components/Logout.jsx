
import React from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { toast } from "react-toastify";
const Logout = () => {
  const navigate = useNavigate();
  const handleConfirm = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    navigate("/login");
  };
  const handleCancel = () => {
    navigate("/dashboard");
  };
  return (
    <div className="logout-container">
      <div className="logout-box">
        <LogOut size={45} />
        <h2>Confirm Logout</h2>
        <p>Are you sure you want to log out of your account?</p>
        <div className="logout-actions">
          <button onClick={handleConfirm}>
            Yes, Logout
          </button>
          <button onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
export default Logout;
