import { useFormik } from "formik";
import { ArrowBigRight, ArrowRight } from "lucide-react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import * as yup from "yup";
import { setLoading } from "../reducSlice/authSlice";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: yup.object({
      email: yup.string().email("invalid email").required("email is required"),
      password: yup.string().required("password is required"),
    }),
    onSubmit: async (values) => {
      dispatch(setLoading(true));
      try {
        const response = await axios.post("/login", values);
        toast.success(response.data.message);
        formik.resetForm();
        localStorage.setItem("token", response.data.token);
        navigate("/dashboard");
      } catch (error) {
        console.log("Frontend error:", error);
        toast.error(error?.response?.data?.message);
      } finally {
        dispatch(setLoading(false));
      }
    },
  });
  return (
    <div className="login_container">
      {loading && (
        <div className="loading_overlay">
          <div className="loader"></div>
        </div>
      )}

      <div className="login_inner_container">
        <div className="login_left">
          <img src="public\urlshortener logo.png" />
        </div>
        <div className="login_right">
          <div className="login_right_header">
            <h1>Welcome Back</h1>
            <p>Login to your account</p>
          </div>
          <form className="login_form_container" onSubmit={formik.handleSubmit}>
            <div className="login_form">
              <input
                type="email"
                placeholder="Email"
                className="login_form_input"
                {...formik.getFieldProps("email")}
              />
              {formik.touched.email && formik.errors.email && (
                <p>{formik.errors.email}</p>
              )}
              <input
                type="password"
                placeholder="Password"
                className="login_form_input"
                {...formik.getFieldProps("password")}
              />
              {formik.touched.password && formik.errors.password && (
                <p>{formik.errors.password}</p>
              )}
              <div className="button_container">
                <ArrowRight className="login_arrow_icon" size={15} />
                <button className="login_btn">Login</button>
              </div>
            </div>
          </form>
          <div className="forgot_container">
            <p>Remember Me</p>
            <Link to="/forgotpassword">Forgot PassWord</Link>
          </div>
          <p>or</p>
          <div className="signup_options">
            <div className="signup_option">
              <i
                className="fa-brands fa-google"
                style={{ color: " #123B3A", fontSize: "20px" }}
              ></i>
              <p>Continue with Google</p>
            </div>
            <div className="signup_option">
              <i
                className="fa-brands fa-github"
                style={{ color: " #123B3A", fontSize: "20px" }}
              ></i>
              <p>Continue with GitHub</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
