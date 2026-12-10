import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import * as yup from "yup";
import { editPost } from "../Thunk/apiThunk";
import { useEffect } from "react";
export function UpdateForm({ post, setLaunchForm }) {
  const [primaryForm, setPrimaryForm] = useState({});
  const dispatch = useDispatch();
  const postData = useSelector((state) =>
    state.profilePage.posts.find((item) => item.data._id === post._id),
  );
  console.log(postData);
  let accessibleData = [""];
  let visibleData = [""];

  if (postData.data.visibility === "Restricted") {
    accessibleData = postData.data.accessibleTo.map((user) => user.userName);
  }
  if (postData.data.accessibility === "Restricted") {
    visibleData = postData.data.visibleTo.map((user) => user.userName);
  }
  const initialValues = {
    title: postData.data.title,
    description: postData.data.description,
    privacy: postData.data.privacy,
    accessibility: postData.data.accessibility,
    visibility: postData.data.visibility,
  };
  const initialValues2 = {
    accessibleTo: accessibleData,
    visibleTo: visibleData,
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
  useEffect(() => {}, [postData.postError]);
  function onSubmit(values) {
    if (
      values.accessibility === "Restricted" ||
      values.visibility === "Restricted"
    ) {
      setPrimaryForm(values);
      return;
    } else {
      dispatch(
        editPost({
          _id: post._id,
          title: values.title,
          description: values.description,
          privacy: values.privacy,
          accessibility: values.accessibility,
          visibility: values.visibility,
          accessibleTo: [""],
          visibleTo: [""],
        }),
      );
      setLaunchForm(false);
    }
  }
  function onSubmit2(values) {
    dispatch(
      editPost({
        _id: post._id,
        title: primaryForm.title,
        description: primaryForm.description,
        privacy: primaryForm.privacy,
        accessibility: primaryForm.accessibility,
        visibility: primaryForm.visibility,
        accessibleTo: values.accessibleTo,
        visibleTo: values.visibleTo,
      }),
    );
    setLaunchForm(false);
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
        alignItems: "stretch",
        gap: "18px",
        width: "100%",
        minWidth: 0,
        boxSizing: "border-box",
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
            minHeight: "420px",
            padding: "20px",
            gap: "14px",
            background: "#111111",
            color: "#F5F5F5",
            border: "1px solid #303030",
            borderRadius: "12px",
            fontFamily:
              'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            boxSizing: "border-box",
            boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
            <label
              style={{ fontSize: "13px", fontWeight: 600, color: "#D4D4D4" }}
            >
              Title
            </label>
            <Field
              name="title"
              placeholder="Enter title here"
              style={{
                width: "100%",
                padding: "11px 12px",
                border: "1px solid #383838",
                borderRadius: "7px",
                background: "#191919",
                color: "#F5F5F5",
                fontSize: "13px",
                boxSizing: "border-box",
              }}
            />
            <ErrorMessage
              name="title"
              component="div"
              style={{ color: "#F87171", fontSize: "12px" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
            <label
              style={{ fontSize: "13px", fontWeight: 600, color: "#D4D4D4" }}
            >
              Description
            </label>
            <Field
              name="description"
              as="textarea"
              rows={4}
              placeholder="Describe your post..."
              style={{
                width: "100%",
                padding: "11px 12px",
                border: "1px solid #383838",
                borderRadius: "7px",
                background: "#191919",
                color: "#F5F5F5",
                fontSize: "13px",
                resize: "none",
                height: "90px",
                minHeight: "90px",
                maxHeight: "90px",
                boxSizing: "border-box",
              }}
            />
            <ErrorMessage
              name="description"
              component="div"
              style={{ color: "#F87171", fontSize: "12px" }}
            />
          </div>

          {[
            {
              label: "Privacy",
              name: "privacy",
              options: ["Public", "Private"],
            },
            {
              label: "Visibility",
              name: "visibility",
              options: ["Owner", "Restricted", "Everyone"],
            },
            {
              label: "Accessibility",
              name: "accessibility",
              options: ["Owner", "Restricted", "Everyone"],
            },
          ].map((group) => (
            <div
              key={group.name}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                padding: "13px",
                border: "1px solid #303030",
                borderRadius: "8px",
                background: "#151515",
              }}
            >
              <label
                style={{ fontSize: "13px", fontWeight: 600, color: "#D4D4D4" }}
              >
                {group.label}
              </label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
                {group.options.map((value) => (
                  <label
                    key={value}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "7px",
                      color: "#BDBDBD",
                      fontSize: "13px",
                      cursor: "pointer",
                    }}
                  >
                    <Field type="radio" name={group.name} value={value} />
                    {value}
                  </label>
                ))}
              </div>
              <ErrorMessage
                name={group.name}
                component="div"
                style={{ color: "#F87171", fontSize: "12px" }}
              />
            </div>
          ))}

          <button
            type="submit"
            style={{
              marginTop: "auto",
              padding: "12px",
              borderRadius: "7px",
              border: "1px solid #FFFFFF",
              background: "#FFFFFF",
              color: "#111111",
              fontSize: "13px",
              fontWeight: 650,
              cursor: "pointer",
            }}
          >
            Edit Post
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
              width: "100%",
              minWidth: 0,
              minHeight: "420px",
              padding: "20px",
              gap: "16px",
              background: "#111111",
              color: "#F5F5F5",
              border: "1px solid #303030",
              borderRadius: "12px",
              fontFamily:
                'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              boxSizing: "border-box",
              boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
            }}
          >
            <h3 style={{ margin: 0, fontSize: "17px", color: "#F5F5F5" }}>
              Restricted Access
            </h3>

            {primaryForm?.visibility === "Restricted" ? (
              <FieldArray name="visibleTo">
                {({ push, remove, form: { values } }) => (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                      padding: "14px",
                      border: "1px solid #303030",
                      borderRadius: "8px",
                      background: "#151515",
                    }}
                  >
                    {console.log(values)}

                    <label
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#D4D4D4",
                      }}
                    >
                      Visible To
                    </label>

                    {values.visibleTo.map((item, index) => (
                      <div
                        key={index}
                        style={{ display: "flex", gap: "8px", minWidth: 0 }}
                      >
                        <Field
                          name={`visibleTo.${index}`}
                          placeholder="Enter username"
                          style={{
                            flex: 1,
                            minWidth: 0,
                            padding: "11px 12px",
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
                            borderRadius: "7px",
                            border: "1px solid #512626",
                            background: "#251515",
                            color: "#F87171",
                            fontSize: "12px",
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
                        alignSelf: "flex-start",
                        padding: "9px 13px",
                        borderRadius: "7px",
                        border: "1px solid #444444",
                        background: "#202020",
                        color: "#E5E5E5",
                        fontSize: "12px",
                        cursor: "pointer",
                      }}
                    >
                      + Add User
                    </button>
                  </div>
                )}
              </FieldArray>
            ) : null}

            {primaryForm?.accessibility === "Restricted" ? (
              <FieldArray name="accessibleTo">
                {({ push, remove, form: { values } }) => (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                      padding: "14px",
                      border: "1px solid #303030",
                      borderRadius: "8px",
                      background: "#151515",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#D4D4D4",
                      }}
                    >
                      Accessible To
                    </label>

                    {values.accessibleTo.map((item, index) => (
                      <div
                        key={index}
                        style={{ display: "flex", gap: "8px", minWidth: 0 }}
                      >
                        <Field
                          name={`accessibleTo.${index}`}
                          placeholder="Enter username"
                          value={item}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            padding: "11px 12px",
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
                            borderRadius: "7px",
                            border: "1px solid #512626",
                            background: "#251515",
                            color: "#F87171",
                            fontSize: "12px",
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
                        alignSelf: "flex-start",
                        padding: "9px 13px",
                        borderRadius: "7px",
                        border: "1px solid #444444",
                        background: "#202020",
                        color: "#E5E5E5",
                        fontSize: "12px",
                        cursor: "pointer",
                      }}
                    >
                      + Add User
                    </button>
                  </div>
                )}
              </FieldArray>
            ) : null}

            <button
              type="submit"
              style={{
                marginTop: "auto",
                padding: "12px",
                borderRadius: "7px",
                border: "1px solid #FFFFFF",
                background: "#FFFFFF",
                color: "#111111",
                fontSize: "13px",
                fontWeight: 650,
                cursor: "pointer",
              }}
            >
              Submit Access Settings
            </button>
          </Form>
        </Formik>
      ) : null}
    </div>
  );
}
