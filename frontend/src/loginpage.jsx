import { useState } from "react";
import axiosInstance from "./Thunk/axios";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router";
import { socket } from "./sockets/socketHandler";
export function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [admin, setAdmin] = useState(false);
  const navigate = useNavigate();
  const initialValues = {
    email: "",
    userName: "",
    password: "",
  };
  const initialValues2 = {
    password: "",
  };

  const validationSchema = yup.object({
    email: yup.string().email("invalid Format").required("Email is required"),
    password: yup.string().required("Password is Required"),
  });

  const validationSchema2 = yup.object({
    password: yup.string().required("password is required"),
  });
  async function onSubmit(values) {
    console.log(values);
    if (!isSignUp) {
      const userLogin = await axiosInstance.post(
        "/logIn",
        { email: values.email, password: values.password },
        { withCredentials: true },
      );
      if (userLogin.data.data) {
        socket.emit("joinRoom", userLogin.data.data._id);
        return navigate("/home");
      } else {
        return navigate("/login");
      }
    }
    if (isSignUp) {
      const userSignUp = await axiosInstance.post("/signUp", {
        email: values.email,
        password: values.password,
      });
      if (userSignUp.data.data) {
        socket.emit("joinRoom", userSignUp.data.data._id);
        return navigate("/home");
      } else {
        return navigate("/login");
      }
    }
  }
  async function onSubmit2(values) {
    const adminAccess = await axiosInstance.post("/adminLogIn", values, {
      withCredentials: true,
    });
    if (!adminAccess.error) {
      navigate("/home");
    } else {
      navigate("/login");
    }
  }
  return (
    <>
      {admin ? (
        <Formik
          initialValues={initialValues2}
          validationSchema={validationSchema2}
          onSubmit={onSubmit2}
        >
          <Form>
            <Field placeholder="Enter the Admin" name="password" />
            <ErrorMessage name="password" />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
              }}
            >
              <input
                type="checkbox"
                onChange={() => setAdmin((prev) => !prev)}
              />
              <label>User</label>
            </div>
            <button>Log-In</button>
          </Form>
        </Formik>
      ) : (
        <Formik
          validationSchema={validationSchema}
          onSubmit={onSubmit}
          initialValues={initialValues}
        >
          <Form
            style={{ display: "flex", flexDirection: "column", width: "50%" }}
          >
            <Field
              placeholder={isSignUp ? "Enter Your Email" : "Enter Your Email"}
              name="email"
            />
            <ErrorMessage name="email" component="div" />
            <Field
              placeholder={
                isSignUp ? "Create a Strong Password" : "Enter Your Password"
              }
              name="password"
            />
            <ErrorMessage name="password" component="div" />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
              }}
            >
              <input
                type="checkbox"
                onChange={() => setAdmin((prev) => !prev)}
              />
              <label>Admin</label>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
              }}
            >
              <button type="submit">
                {isSignUp ? "Create-Account" : "Log-In"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsSignUp((prev) => !prev);
                }}
              >
                {isSignUp ? "Go-Back" : "Sign-Up"}
              </button>
            </div>
          </Form>
        </Formik>
      )}
    </>
  );
}
