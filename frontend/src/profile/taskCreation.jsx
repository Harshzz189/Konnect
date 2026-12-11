import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import { useDispatch } from "react-redux";
import { useRef, useState } from "react";
import * as yup from "yup";
import { createPost } from "../Thunk/apiThunk";
export function CreateTask() {
  const [primaryForm, setPrimaryForm] = useState({});
  const [wrap, setWrap] = useState(false);
  const primaryFormRef = useRef(null);
  const dispatch = useDispatch();
  const initialValues = {
    title: "",
    description: "",
    privacy: "",
    accessibility: "",
    visibility: "",
  };
  const initialValues2 = {
    accessibleTo: [""],
    visibleTo: [""],
  };
  const validationSchema = yup.object({
    title: yup.string().required("Title is Needed"),
    description: yup.string().required("Description is needed"),
    privacy: yup.string().required("Choose the privacy of the Task"),
    visibility: yup.string().required("Set The Visibility of the Task"),
    accessibility: yup.string().required("Set the accessibility of the Task "),
  });
  const validationSchema2 = yup.object({
    visibleTo: yup.array().when("visibility", {
      is: "Restricted",
      then: (schema) =>
        schema
          .of(yup.string().trim().required("Username cannot be empty"))
          .min(1, "Add at least one user")
          .required("Add at least one user"),
      otherwise: (schema) => schema.notRequired(),
    }),

    accessibleTo: yup.array().when("accessibility", {
      is: "Restricted",
      then: (schema) =>
        schema
          .of(yup.string().trim().required("Username cannot be empty"))
          .min(1, "Add at least one user")
          .required("Add at least one user"),
      otherwise: (schema) => schema.notRequired(),
    }),
  });
  function onSubmit(values, { resetForm }) {
    if (
      values.accessibility === "Restricted" ||
      values.visibility === "Restricted"
    ) {
      setPrimaryForm(values);
      setWrap((prev) => !prev);
      return;
    } else {
      dispatch(
        createPost({
          title: values.title,
          description: values.description,
          privacy: values.privacy,
          accessibility: values.accessibility,
          visibility: values.visibility,
          accessibleTo: [""],
          visibleTo: [""],
        }),
      )
        .then(() => {
          resetForm();
        })
        .catch(() => {});
    }
  }
  function onSubmit2(values, { resetForm }) {
    dispatch(
      createPost({
        title: primaryForm.title,
        description: primaryForm.description,
        privacy: primaryForm.privacy,
        accessibility: primaryForm.accessibility,
        visibility: primaryForm.visibility,
        accessibleTo: values.accessibleTo,
        visibleTo: values.visibleTo,
      }),
    );
    primaryFormRef.current.resetForm();
    setWrap((prev) => !prev);
  }
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          primaryForm?.visibility === "Restricted" ||
          primaryForm?.accessibility === "Restricted"
            ? "repeat(2, minmax(0, 1fr))"
            : "minmax(0, 1fr)",
        gap: "18px",
        alignItems: "stretch",
        width: "100%",
        minWidth: 0,
        boxSizing: "border-box",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        innerRef={primaryFormRef}
        onSubmit={onSubmit}
      >
        <Form
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            minWidth: 0,
            height: "100%",
            gap: "14px",
            padding: "20px",
            border: "1px solid #303030",
            borderRadius: "12px",
            backgroundColor: "#111111",
            color: "#F5F5F5",
            boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
            boxSizing: "border-box",
          }}
        >
          <Field
            style={{
              width: "100%",
              padding: "11px 12px",
              border: "1px solid #383838",
              borderRadius: "7px",
              fontSize: "14px",
              background: "#191919",
              color: "#F5F5F5",
              boxSizing: "border-box",
              outline: "none",
            }}
            placeholder="Enter title here"
            name="title"
          />

          <ErrorMessage
            name="title"
            component="div"
            style={{ color: "#F87171", fontSize: "12px" }}
          />

          <Field
            style={{
              width: "100%",
              padding: "11px 12px",
              border: "1px solid #383838",
              borderRadius: "7px",
              fontSize: "14px",
              height: "90px",
              minHeight: "90px",
              maxHeight: "90px",
              resize: "none",
              background: "#191919",
              color: "#F5F5F5",
              boxSizing: "border-box",
              outline: "none",
            }}
            placeholder="Write your description..."
            as="textarea"
            rows={4}
            name="description"
          />

          <ErrorMessage
            name="description"
            component="div"
            style={{ color: "#F87171", fontSize: "12px" }}
          />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "14px",
              padding: "13px",
              border: "1px solid #303030",
              borderRadius: "8px",
              background: "#151515",
              fontSize: "13px",
            }}
          >
            <strong style={{ minWidth: "90px", color: "#D4D4D4" }}>
              Privacy
            </strong>

            <label
              style={{ display: "flex", alignItems: "center", gap: "6px" }}
            >
              <Field type="radio" name="privacy" value="Public" />
              Public
            </label>

            <label
              style={{ display: "flex", alignItems: "center", gap: "6px" }}
            >
              <Field type="radio" name="privacy" value="Private" />
              Private
            </label>

            <ErrorMessage
              name="privacy"
              component="div"
              style={{ color: "#F87171", fontSize: "12px", width: "100%" }}
            />
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "14px",
              padding: "13px",
              border: "1px solid #303030",
              borderRadius: "8px",
              background: "#151515",
              fontSize: "13px",
            }}
          >
            <strong style={{ minWidth: "90px", color: "#D4D4D4" }}>
              Visibility
            </strong>

            {["Owner", "Restricted", "Everyone"].map((value) => (
              <label
                key={value}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <Field type="radio" name="visibility" value={value} />
                {value}
              </label>
            ))}

            <ErrorMessage
              name="visibility"
              component="div"
              style={{ color: "#F87171", fontSize: "12px", width: "100%" }}
            />
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "14px",
              padding: "13px",
              border: "1px solid #303030",
              borderRadius: "8px",
              background: "#151515",
              fontSize: "13px",
            }}
          >
            <strong style={{ minWidth: "90px", color: "#D4D4D4" }}>
              Accessibility
            </strong>

            {["Owner", "Restricted", "Everyone"].map((value) => (
              <label
                key={value}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <Field type="radio" name="accessibility" value={value} />
                {value}
              </label>
            ))}

            <ErrorMessage
              name="accessibility"
              component="div"
              style={{ color: "#F87171", fontSize: "12px", width: "100%" }}
            />
          </div>

          <button
            type="submit"
            style={{
              marginTop: "auto",
              padding: "12px",
              backgroundColor: "#FFFFFF",
              color: "#111111",
              border: "1px solid #FFFFFF",
              borderRadius: "7px",
              fontSize: "14px",
              fontWeight: 650,
              cursor: "pointer",
              transition: "0.2s",
            }}
          >
            Create Post
          </button>
        </Form>
      </Formik>

      {(primaryForm?.visibility === "Restricted" ||
        primaryForm?.accessibility === "Restricted") &&
      wrap ? (
        <Formik
          onSubmit={onSubmit2}
          validationSchema={validationSchema2}
          initialValues={initialValues2}
        >
          <Form
            style={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              minWidth: 0,
              height: "100%",
              gap: "14px",
              padding: "20px",
              border: "1px solid #303030",
              borderRadius: "12px",
              background: "#111111",
              color: "#F5F5F5",
              boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
              boxSizing: "border-box",
            }}
          >
            {primaryForm?.visibility === "Restricted" ? (
              <div
                style={{
                  border: "1px solid #303030",
                  borderRadius: "8px",
                  padding: "14px",
                  background: "#151515",
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  minHeight: 0,
                }}
              >
                <h4
                  style={{
                    margin: "0 0 12px",
                    fontSize: "14px",
                    color: "#F5F5F5",
                  }}
                >
                  Visible To
                </h4>

                <FieldArray name="visibleTo">
                  {({ push, remove, form: { values } }) => (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        minHeight: 0,
                        overflowY: "auto",
                      }}
                    >
                      {values.visibleTo.map((item, index) => (
                        <div
                          key={index}
                          style={{ display: "flex", gap: "8px", minWidth: 0 }}
                        >
                          <Field
                            name={`visibleTo.${index}`}
                            placeholder="Enter the username"
                            style={{
                              flex: 1,
                              minWidth: 0,
                              padding: "11px",
                              border: "1px solid #383838",
                              borderRadius: "7px",
                              background: "#191919",
                              color: "#F5F5F5",
                              fontSize: "13px",
                              boxSizing: "border-box",
                            }}
                          />

                          <button
                            type="button"
                            onClick={() => remove(index)}
                            style={{
                              padding: "9px 12px",
                              background: "#251515",
                              color: "#F87171",
                              border: "1px solid #512626",
                              borderRadius: "7px",
                              cursor: "pointer",
                              fontSize: "12px",
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => push("")}
                        style={{
                          padding: "9px 14px",
                          background: "#202020",
                          color: "#E5E5E5",
                          border: "1px solid #444444",
                          borderRadius: "7px",
                          cursor: "pointer",
                          alignSelf: "flex-start",
                          fontSize: "12px",
                        }}
                      >
                        + Add User
                      </button>
                    </div>
                  )}
                </FieldArray>
              </div>
            ) : (
              ""
            )}

            {primaryForm?.accessibility === "Restricted" ? (
              <div
                style={{
                  border: "1px solid #303030",
                  borderRadius: "8px",
                  padding: "14px",
                  background: "#151515",
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  minHeight: 0,
                }}
              >
                <h4
                  style={{
                    margin: "0 0 12px",
                    fontSize: "14px",
                    color: "#F5F5F5",
                  }}
                >
                  Accessible To
                </h4>

                <FieldArray name="accessibleTo">
                  {({ push, remove, form: { values } }) => (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        minHeight: 0,
                        overflowY: "auto",
                      }}
                    >
                      {values.accessibleTo.map((item, index) => (
                        <div
                          key={index}
                          style={{ display: "flex", gap: "8px", minWidth: 0 }}
                        >
                          <Field
                            name={`accessibleTo.${index}`}
                            placeholder="Enter the username"
                            style={{
                              flex: 1,
                              minWidth: 0,
                              padding: "11px",
                              border: "1px solid #383838",
                              borderRadius: "7px",
                              background: "#191919",
                              color: "#F5F5F5",
                              fontSize: "13px",
                              boxSizing: "border-box",
                            }}
                          />

                          <button
                            type="button"
                            onClick={() => remove(index)}
                            style={{
                              padding: "9px 12px",
                              background: "#251515",
                              color: "#F87171",
                              border: "1px solid #512626",
                              borderRadius: "7px",
                              cursor: "pointer",
                              fontSize: "12px",
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => push("")}
                        style={{
                          padding: "9px 14px",
                          background: "#202020",
                          color: "#E5E5E5",
                          border: "1px solid #444444",
                          borderRadius: "7px",
                          cursor: "pointer",
                          alignSelf: "flex-start",
                          fontSize: "12px",
                        }}
                      >
                        + Add User
                      </button>
                    </div>
                  )}
                </FieldArray>
              </div>
            ) : (
              ""
            )}

            <button
              type="submit"
              style={{
                marginTop: "auto",
                padding: "12px",
                background: "#FFFFFF",
                color: "#111111",
                border: "1px solid #FFFFFF",
                borderRadius: "7px",
                fontWeight: 650,
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              Submit Changes
            </button>
          </Form>
        </Formik>
      ) : (
        ""
      )}
    </div>
  );
}
