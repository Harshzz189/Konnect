import { useState } from "react";
import axiosInstance from "./Thunk/axios";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router";
import { socket } from "./sockets/socketHandler";
export function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();
  const initialValues = {
    email: "",
    userName: "",
    password: "",
  };
  const validationSchema = yup.object({
    email: yup.string().email("invalid Format").required("Email is required"),
    userName: yup.string().when("$isSignUp", {
      is: true,
      then: (schema) => schema.required("Required"),
      otherwise: (schema) => schema.notRequired(),
    }),
    password: yup.string().required("Password is Required"),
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
        userName: values.userName,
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
  return (
    <div style={{ display: "grid", gridTemplateColumns: "45% 75%" }}>
      <div></div>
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
          {isSignUp ? (
            <>
              <Field placeholder="Create UserName" name="userName" />
              <ErrorMessage name="userName" component="div" />
            </>
          ) : (
            ""
          )}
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
          ></div>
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
    </div>
  );
}
