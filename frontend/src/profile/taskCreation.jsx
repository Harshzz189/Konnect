import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import { useDispatch } from "react-redux";
import { useState } from "react";
import * as yup from "yup";
import { createPost } from "../Thunk/apiThunk";
export function CreateTask() {
  const [primaryForm, setPrimaryForm] = useState({});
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
          .of(yup.string().trim().required("Username is required"))
          .min(1, "Add at least one user"),
      otherwise: (schema) => schema.notRequired(),
    }),

    accessibleTo: yup.array().when("accessibility", {
      is: "Restricted",
      then: (schema) =>
        schema
          .of(yup.string().trim().required("Username is required"))
          .min(1, "Add at least one user"),
      otherwise: (schema) => schema.notRequired(),
    }),
  });
  function onSubmit(values) {
    if (
      values.accessibility === "Restricted" ||
      values.visibility === "Restricted"
    ) {
      setPrimaryForm(values);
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
      );
    }
  }
  function onSubmit2(values) {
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
  }
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
        gap: "20px",
        alignItems: "start",
        width: "100%",
      }}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        <Form
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            minWidth: 0,
            gap: "12px",

            padding: "20px",
            border: "1px solid #222222",
            borderRadius: "10px",
            backgroundColor: "#ffffff",
            color: "#111111",
            boxShadow: "0 3px 8px rgba(0,0,0,0.06)",
            boxSizing: "border-box",
          }}
        >
          <Field
            style={{
              padding: "11px",
              border: "1px solid #222222",
              borderRadius: "5px",
              fontSize: "14px",
              background: "#ffffff",
              color: "#111111",
            }}
            placeholder="Enter title here"
            name="title"
          />

          <ErrorMessage
            name="title"
            component="div"
            style={{ color: "#555555", fontSize: "12px" }}
          />

          <Field
            style={{
              padding: "11px",
              border: "1px solid #222222",
              borderRadius: "5px",
              fontSize: "14px",
              minHeight: "110px",
              resize: "vertical",
              background: "#ffffff",
              color: "#111111",
            }}
            placeholder="Write your description..."
            as="textarea"
            rows={5}
            name="description"
          />

          <ErrorMessage
            name="description"
            component="div"
            style={{ color: "#555555", fontSize: "12px" }}
          />

          {/* Privacy */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px",

              padding: "12px",
              border: "1px solid #dddddd",
              borderRadius: "6px",
            }}
          >
            <strong style={{ minWidth: "90px" }}>Privacy</strong>

            <label
              style={{ display: "flex", alignItems: "center", gap: "5px" }}
            >
              <Field type="radio" name="privacy" value="Public" />
              Public
            </label>

            <label
              style={{ display: "flex", alignItems: "center", gap: "5px" }}
            >
              <Field type="radio" name="privacy" value="Private" />
              Private
            </label>

            <ErrorMessage
              name="privacy"
              component="div"
              style={{ color: "#555555", fontSize: "12px", width: "100%" }}
            />
          </div>

          {/* Visibility */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px",

              padding: "12px",
              border: "1px solid #dddddd",
              borderRadius: "6px",
            }}
          >
            <strong style={{ minWidth: "90px" }}>Visibility</strong>

            {["Owner", "Restricted", "Everyone"].map((value) => (
              <label
                key={value}
                style={{ display: "flex", alignItems: "center", gap: "5px" }}
              >
                <Field type="radio" name="visibility" value={value} />
                {value}
              </label>
            ))}

            <ErrorMessage
              name="visibility"
              component="div"
              style={{ color: "#555555", fontSize: "12px", width: "100%" }}
            />
          </div>

          {/* Accessibility */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px",

              padding: "12px",
              border: "1px solid #dddddd",
              borderRadius: "6px",
            }}
          >
            <strong style={{ minWidth: "90px" }}>Accessibility</strong>

            {["Owner", "Restricted", "Everyone"].map((value) => (
              <label
                key={value}
                style={{ display: "flex", alignItems: "center", gap: "5px" }}
              >
                <Field type="radio" name="accessibility" value={value} />
                {value}
              </label>
            ))}

            <ErrorMessage
              name="accessibility"
              component="div"
              style={{ color: "#555555", fontSize: "12px", width: "100%" }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: "11px",
              backgroundColor: "#111111",
              color: "#ffffff",
              border: "1px solid #111111",
              borderRadius: "5px",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Create Post
          </button>
        </Form>
      </Formik>

      {primaryForm?.visibility === "Restricted" ||
      primaryForm?.accessibility === "Restricted" ? (
        <Formik
          onSubmit={onSubmit2}
          validationSchema={validationSchema2}
          initialValues={initialValues2}
        >
          <Form
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              padding: "20px",
              border: "1px solid #222222",
              borderRadius: "10px",
              background: "#ffffff",
              color: "#111111",
              boxShadow: "0 3px 8px rgba(0,0,0,0.06)",
            }}
          >
            {primaryForm?.visibility === "Restricted" ? (
              <div
                style={{
                  border: "1px solid #dddddd",
                  borderRadius: "6px",
                  padding: "14px",
                }}
              >
                <h4 style={{ margin: "0 0 12px" }}>Visible To</h4>

                <FieldArray name="visibleTo">
                  {({ push, remove, form: { values } }) => (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        maxHeight: "250px",
                        overflowY: "auto",
                      }}
                    >
                      {values.visibleTo.map((item, index) => (
                        <div
                          key={index}
                          style={{ display: "flex", gap: "8px" }}
                        >
                          <Field
                            name={`visibleTo.${index}`}
                            placeholder="Enter the username"
                            style={{
                              flex: 1,
                              minWidth: 0,
                              padding: "10px",
                              border: "1px solid #222222",
                              borderRadius: "5px",
                              background: "#ffffff",
                              color: "#111111",
                            }}
                          />

                          <button
                            type="button"
                            onClick={() => remove(index)}
                            style={{
                              padding: "8px 12px",
                              background: "#ffffff",
                              color: "#111111",
                              border: "1px solid #111111",
                              borderRadius: "5px",
                              cursor: "pointer",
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
                          background: "#ffffff",
                          color: "#111111",
                          border: "1px solid #111111",
                          borderRadius: "5px",
                          cursor: "pointer",
                          alignSelf: "flex-start",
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
                  border: "1px solid #dddddd",
                  borderRadius: "6px",
                  padding: "14px",
                }}
              >
                <h4 style={{ margin: "0 0 12px" }}>Accessible To</h4>

                <FieldArray name="accessibleTo">
                  {({ push, remove, form: { values } }) => (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        maxHeight: "250px",
                        overflowY: "auto",
                      }}
                    >
                      {values.accessibleTo.map((item, index) => (
                        <div
                          key={index}
                          style={{ display: "flex", gap: "8px" }}
                        >
                          <Field
                            name={`accessibleTo.${index}`}
                            placeholder="Enter the username"
                            style={{
                              flex: 1,
                              minWidth: 0,
                              padding: "10px",
                              border: "1px solid #222222",
                              borderRadius: "5px",
                              background: "#ffffff",
                              color: "#111111",
                            }}
                          />

                          <button
                            type="button"
                            onClick={() => remove(index)}
                            style={{
                              padding: "8px 12px",
                              background: "#ffffff",
                              color: "#111111",
                              border: "1px solid #111111",
                              borderRadius: "5px",
                              cursor: "pointer",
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
                          background: "#ffffff",
                          color: "#111111",
                          border: "1px solid #111111",
                          borderRadius: "5px",
                          cursor: "pointer",
                          alignSelf: "flex-start",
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
                padding: "11px",
                background: "#111111",
                color: "#ffffff",
                border: "1px solid #111111",
                borderRadius: "5px",
                fontWeight: "600",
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
