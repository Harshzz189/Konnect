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
  const [error, setError] = useState(null);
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
      try {
        const userLogin = await axiosInstance.post(
          "/logIn",
          { email: values.email, password: values.password },
          { withCredentials: true },
        );
        socket.emit("joinRoom", userLogin.data.data._id);
        dispatch(currentUser(userLogin.data.data));
        return navigate("/home");
      } catch (err) {
        setError(err.response.data.error);
        return;
      }
    }
    if (isSignUp) {
      try {
        const userSignUp = await axiosInstance.post("/signUp", {
          email: values.email,
          userName: values.userName,
          password: values.password,
        });
        socket.emit("joinRoom", userSignUp.data.data._id);
        dispatch(currentUser(userSignUp.data.data));
        return navigate("/home");
      } catch (err) {
        console.log(err.response);
        setError(err.response.data.error);
        return;
      }
    }
  }
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        color: "#f5f5f5",
        display: "grid",
        gridTemplateRows: "110px 1fr",
        padding: "30px 6%",
        boxSizing: "border-box",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          borderBottom: "1px solid #242424",
          paddingBottom: "20px",
        }}
      >
        <div
          style={{
            width: "46px",
            height: "46px",
            borderRadius: "14px",
            background: "#f5f5f5",
            color: "#0a0a0a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          K
        </div>

        <h1
          style={{
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            fontWeight: "600",
            fontSize: "34px",
            letterSpacing: "-1.5px",
            margin: 0,
          }}
        >
          Konnect
        </h1>

        <div
          style={{
            marginLeft: "auto",
            color: "#777",
            fontSize: "13px",
            letterSpacing: "2px",
          }}
        >
          CONNECT · SHARE · GROW
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 430px",
          gap: "8%",
          alignItems: "center",
          padding: "55px 0",
        }}
      >
        <div
          style={{
            maxWidth: "620px",
            padding: "20px 0",
          }}
        >
          <div
            style={{
              color: "#888",
              fontSize: "12px",
              letterSpacing: "4px",
              marginBottom: "25px",
            }}
          >
            YOUR COMMUNITY. YOUR SPACE.
          </div>

          <h2
            style={{
              fontSize: "clamp(42px, 5vw, 68px)",
              fontFamily: "Georgia, serif",
              fontWeight: "400",
              lineHeight: "1.12",
              letterSpacing: "-2px",
              margin: "0 0 25px",
            }}
          >
            Meaningful
            <br />
            connections.
            <br />
            <span style={{ color: "#777", fontStyle: "italic" }}>
              One platform.
            </span>
          </h2>

          <p
            style={{
              color: "#999",
              fontSize: "16px",
              lineHeight: "1.8",
              maxWidth: "480px",
              marginBottom: "40px",
            }}
          >
            A space to share ideas, build communities, and stay connected with
            the people who matter.
          </p>

          <div
            style={{
              display: "grid",
              gap: "22px",
            }}
          >
            {[
              {
                number: "01",
                title: "Share your thoughts",
                description:
                  "Create posts, express yourself and engage with your community.",
              },
              {
                number: "02",
                title: "Control your space",
                description:
                  "Choose visibility, manage accessibility and share privately.",
              },
              {
                number: "03",
                title: "Stay connected",
                description:
                  "Interact through comments, reactions, notifications and rooms.",
              },
              {
                number: "04",
                title: "Your activity, organized",
                description:
                  "Keep track of interactions, updates and your community activity.",
              },
            ].map((item) => (
              <div
                key={item.number}
                style={{
                  display: "flex",
                  gap: "18px",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    color: "#666",
                    fontSize: "12px",
                    paddingTop: "4px",
                  }}
                >
                  {item.number}
                </div>

                <div>
                  <h3
                    style={{
                      fontSize: "15px",
                      margin: "0 0 7px",
                      fontWeight: "500",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      color: "#777",
                      fontSize: "13px",
                      lineHeight: "1.6",
                      margin: 0,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            background: "#111111",
            border: "1px solid #292929",
            borderRadius: "22px",
            padding: "42px 35px",
            width: "100%",
            boxSizing: "border-box",
            boxShadow: "0 25px 80px rgba(0,0,0,0.35)",
          }}
        >
          <div style={{ marginBottom: "32px" }}>
            <div
              style={{
                fontSize: "11px",
                color: "#777",
                letterSpacing: "3px",
                marginBottom: "14px",
              }}
            >
              WELCOME TO KONNECT
            </div>

            <h2
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "32px",
                fontWeight: "400",
                margin: "0 0 12px",
              }}
            >
              {isSignUp ? "Create your account" : "Welcome back"}
            </h2>

            <p
              style={{
                color: "#777",
                fontSize: "14px",
                lineHeight: "1.6",
                margin: 0,
              }}
            >
              {isSignUp
                ? "Join the community and start connecting."
                : "Sign in to continue your journey."}
            </p>
          </div>

          <Formik
            validationSchema={validationSchema}
            onSubmit={onSubmit}
            initialValues={initialValues}
          >
            <Form
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
                width: "100%",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    color: "#aaa",
                    fontSize: "13px",
                    marginBottom: "9px",
                  }}
                >
                  Email address
                </label>

                <Field
                  placeholder="Enter your email"
                  name="email"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "15px",
                    background: "#181818",
                    color: "#f5f5f5",
                    border: "1px solid #303030",
                    borderRadius: "10px",
                    outline: "none",
                    fontSize: "14px",
                  }}
                />

                <ErrorMessage
                  name="email"
                  component="div"
                  style={{ color: "#aaa", fontSize: "12px", marginTop: "7px" }}
                />
              </div>

              {isSignUp ? (
                <div>
                  <label
                    style={{
                      display: "block",
                      color: "#aaa",
                      fontSize: "13px",
                      marginBottom: "9px",
                    }}
                  >
                    Username
                  </label>

                  <Field
                    placeholder="Create username"
                    name="userName"
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      padding: "15px",
                      background: "#181818",
                      color: "#f5f5f5",
                      border: "1px solid #303030",
                      borderRadius: "10px",
                      outline: "none",
                      fontSize: "14px",
                    }}
                  />

                  <ErrorMessage
                    name="userName"
                    component="div"
                    style={{
                      color: "#aaa",
                      fontSize: "12px",
                      marginTop: "7px",
                    }}
                  />
                </div>
              ) : null}

              <div>
                <label
                  style={{
                    display: "block",
                    color: "#aaa",
                    fontSize: "13px",
                    marginBottom: "9px",
                  }}
                >
                  Password
                </label>

                <Field
                  placeholder={
                    isSignUp
                      ? "Create a strong password"
                      : "Enter your password"
                  }
                  name="password"
                  type="password"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "15px",
                    background: "#181818",
                    color: "#f5f5f5",
                    border: "1px solid #303030",
                    borderRadius: "10px",
                    outline: "none",
                    fontSize: "14px",
                  }}
                />

                <ErrorMessage
                  name="password"
                  component="div"
                  style={{ color: "#aaa", fontSize: "12px", marginTop: "7px" }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  marginTop: "12px",
                }}
              >
                <button
                  type="submit"
                  style={{
                    width: "100%",
                    padding: "15px",
                    background: "#f5f5f5",
                    color: "#0a0a0a",
                    border: "none",
                    borderRadius: "10px",
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  {isSignUp ? "Create Account →" : "Log In →"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp((prev) => !prev);
                  }}
                  style={{
                    width: "100%",
                    padding: "14px",
                    background: "transparent",
                    color: "#aaa",
                    border: "1px solid #303030",
                    borderRadius: "10px",
                    fontSize: "13px",
                    cursor: "pointer",
                  }}
                >
                  {isSignUp
                    ? "Already have an account? Log In"
                    : "New to Konnect? Create an Account"}
                </button>
              </div>
            </Form>
          </Formik>
          <div style={{ marginTop: "18px" }}>
            {error && (
              <div
                style={{
                  padding: "13px 15px",
                  background: "rgba(239, 68, 68, 0.08)",
                  border: "1px solid rgba(239, 68, 68, 0.25)",
                  borderRadius: "10px",
                  color: "#f87171",
                  fontSize: "13px",
                  lineHeight: "1.6",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "10px",
                }}
              >
                <span style={{ fontSize: "15px" }}>⚠</span>
                <span>{error}</span>
              </div>
            )}
          </div>
          <p
            style={{
              textAlign: "center",
              color: "#555",
              fontSize: "11px",
              marginTop: "30px",
            }}
          >
            YOUR SPACE. YOUR PEOPLE. YOUR KONNECT.
          </p>
        </div>
      </div>
    </div>
  );
}
