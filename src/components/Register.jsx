import axios from "axios";
import { useFormik } from "formik";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import * as yup from "yup";
import { setLoading } from "../reducSlice/authSlice";
import { toast } from "react-toastify";
const Register = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
    validationSchema: yup.object({
      firstName: yup.string().required("name is required"),
      lastName: yup.string().required("name is required"),
      email: yup.string().required("email is required").email("invalid email"),
      password: yup.string().required("password is required"),
    }),
    onSubmit: async (values) => {
      dispatch(setLoading(true));
      try {
        const response = await axios.post("/register", values);
        toast.success(response.data.message);
        formik.resetForm();
        navigate("/dashboard");
      } catch (error) {
        toast.error(error.response.data.message);
        formik.resetForm();
      } finally {
        dispatch(setLoading(false));
      }
    },
  });

  return (
    <div className="register_container">
      {loading && (
        <div className="loading_overlay">
          <div className="loader"></div>
        </div>
      )}

      <div className="register_form_container">
        <div className="register_left">
          <img
            src="public\urlshortener logo.png"
            alt=""
            className="logo_image"
          />
        </div>
        <div className="register_right">
          <div className="register_right_header">
            <h1>Create Your Account</h1>
            <p>Turn long URLs into short, powerful connections</p>
          </div>
          <form className="register_form" onSubmit={formik.handleSubmit}>
            <label>First Name</label>
            <input
              type="text"
              className="register_input"
              {...formik.getFieldProps("firstName")}
            />
            {formik.touched.firstName && formik.errors.firstName && (
              <p className="error">{formik.errors.firstName}</p>
            )}
            <label>Last Name</label>
            <input
              type="text"
              className="register_input"
              {...formik.getFieldProps("lastName")}
            />
            {formik.touched.lastName && formik.errors.lastName && (
              <p className="error">{formik.errors.lastName}</p>
            )}
            <label>Email</label>
            <input
              type="email"
              className="register_input"
              {...formik.getFieldProps("email")}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="error">{formik.errors.email}</p>
            )}
            <label>Password</label>
            <input
              type="password"
              className="register_input"
              {...formik.getFieldProps("password")}
            />
            {formik.touched.password && formik.errors.password && (
              <p className="error">{formik.errors.password}</p>
            )}
            <button type="submit" className="register_btn">
              Create Account
            </button>
          </form>
          <p>
            Already have an account?{" "}
            <Link className="login_link" to="/login">
              LogIn
            </Link>
          </p>
          <p >or</p>
          <div className="signup_options">
            <div className="signup_option">
              <i
                className="fa-brands fa-google"
                style={{ color: " #123B3A", fontSize: "20px" }}
              ></i>
              <p className="signup_ggogle">Sigpup with google</p>
            </div>
            <div className="signup_option">
              <i
                className="fa-brands fa-github"
                style={{ color: "#123B3A", fontSize: "20px" }}
              ></i>
              <p className="signup_github">Signup with github</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
