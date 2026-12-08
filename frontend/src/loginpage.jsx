import { useState } from "react";
import axiosInstance from "./Thunk/axios";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router";
import { socket } from "./sockets/socketHandler";
import { useDispatch } from "react-redux";
import { currentUser } from "./Slices/userSlice";
export function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const dispatch = useDispatch();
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
    if (!isSignUp) {
      const userLogin = await axiosInstance.post(
        "/logIn",
        { email: values.email, password: values.password },
        { withCredentials: true },
      );
      console.log(userLogin);
      if (userLogin.data.data) {
        socket.emit("joinRoom", userLogin.data.data._id);
        dispatch(currentUser(userLogin.data.data));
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
        dispatch(currentUser(userSignUp.data.data));
        return navigate("/home");
      } else {
        return navigate("/login");
      }
    }
  }
  return (
    <div
      style={{
        display: "grid",
        gridTemplateRows: "250PX 500px",
        border: "solid  3px  rgba(0,0,0,1)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          border: "solid  3px  rgb(188, 83, 83)",
        }}
      >
        <h1>KONNECT</h1>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "55% 44%",
          gap: "1%",
          border: "solid  3px  rgb(25, 161, 71)",
        }}
      >
        <div style={{ border: "solid  3px  rgb(179, 40, 151)" }}></div>
        <Formik
          validationSchema={validationSchema}
          onSubmit={onSubmit}
          initialValues={initialValues}
          style={{ width: "100%" }}
        >
          <Form
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              border: "solid  3px  rgb(22, 20, 174)",
              width: "100%",
            }}
          >
            <Field
              placeholder={isSignUp ? "Enter Your Email" : "Enter Your Email"}
              name="email"
            />
            <div>
              <ErrorMessage name="email" component="div" />
            </div>
            <div>
              {isSignUp ? (
                <div>
                  <Field placeholder="Create UserName" name="userName" />
                  <ErrorMessage name="userName" component="div" />
                </div>
              ) : (
                ""
              )}
            </div>
            <Field
              style={{ display: "flex" }}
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
                border: "solid  3px  rgb(193, 216, 13)",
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
    </div>
  );
}
