import axios from "axios";
import { useFormik } from "formik";
import { ArrowLeft, Lock, RefreshCw } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../reducSlice/authSlice";
const ResetPassword = () => {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.auth.loading);
  const navigate = useNavigate();
  const { token } = useParams();

  const formik = useFormik({
    initialValues: {
      newpassword: "",
      confirmpassword: "",
    },
    validationSchema: yup.object({
      newpassword: yup.string().required("Password is Required"),
      confirmpassword: yup
        .string()
        .required("password is required")
        .oneOf([yup.ref("newpassword")], "password does not match"),
    }),
    onSubmit: async (values) => {
      dispatch(setLoading(true));

      try {
        const response = await axios.put(`/changepassword/${token}`, {
          newpassword: values.newpassword,
        });

        toast.success(response.data.message);
        navigate("/login");
      } catch (error) {
        toast.error(error?.response?.data?.message || "server failed");
        dispatch(setLoading(false));
      }
    },
  });

  return (
    <div className="resetpass_container">
      {loading && (
        <div className="loading_overlay">
          <div className="loader"></div>
        </div>
      )}
      <div className="resetpass_card">
        <div className="resetpass_header">
          <h1 className="resetpass_title">Reset Password</h1>
          <p className="resetpass_description">Enter your new password below</p>
        </div>

        <form onSubmit={formik.handleSubmit}>
          <div className="resetpass_input_box">
            <Lock className="resetpass_lock_icon" size={15} />
            <input
              className="resetpass_input"
              type="password"
              placeholder="New Password"
              {...formik.getFieldProps("newpassword")}
            />
            {formik.touched.newpassword && formik.errors.newpassword && (
              <p className="error.message">{formik.errors.newpassword}</p>
            )}
          </div>

          <div className="resetpass_input_box">
            <Lock className="resetpass_lock_icon" size={15} />
            <input
              className="resetpass_confirm_input"
              type="password"
              placeholder="Confirm Password"
              {...formik.getFieldProps("confirmpassword")}
            />
            {formik.touched.confirmpassword &&
              formik.errors.confirmpassword && (
                <p className="error.message">{formik.errors.confirmpassword}</p>
              )}
          </div>

          <div className="resetpass_btn_box">
            <button className="resetpass_submit_btn" type="submit">
              <RefreshCw className="resetpass_refresh_icon" size={15} />
              Reset Password
            </button>
          </div>
        </form>

        <div className="resetpass_back_box">
          <ArrowLeft className="resetpass_back_icon" size={15} />
          <Link className="resetpass_back_link" to="/login">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
