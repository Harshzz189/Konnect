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
    <>
      <Formik
        style={{ outline: "3px solid orange" }}
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        <Form
          style={{
            display: "flex",
            flexDirection: "column",
            width: "50%",
            gap: "5px",
            outline: "3px solid yellow",
            padding: "8px",
          }}
        >
          <Field
            style={{ outline: "3px solid orange" }}
            placeholder="enter title here"
            name="title"
          ></Field>
          <ErrorMessage name="title" />
          <Field
            style={{ outline: "3px solid orange" }}
            placeholder="description"
            as="textarea"
            row={5}
            name="description"
          />
          <ErrorMessage name="description" />
          <div style={{ display: "flex", outline: "3px dashed black" }}>
            <label>Privacy</label>
            <div>
              <Field type="radio" name="privacy" value="Public" />
              <label>Public</label>
            </div>
            <div>
              <Field type="radio" name="privacy" value="Private" />
              <label>Private</label>
            </div>
            <ErrorMessage name="privacy" />
          </div>
          <div style={{ display: "flex", outline: "3px dashed black" }}>
            <label>Visibility</label>
            <div>
              <Field type="radio" name="visibility" value="Owner" />
              <label>Owner</label>
            </div>
            <div>
              <Field type="radio" name="visibility" value="Restricted" />
              <label>Restricted</label>
            </div>
            <div>
              <Field type="radio" name="visibility" value="Everyone" />
              <label>Everyone</label>
            </div>
            <ErrorMessage name="visibility" />
          </div>
          <div style={{ display: "flex", outline: "3px dashed black" }}>
            <label>Accessibility</label>
            <div>
              <Field type="radio" name="accessibility" value="Owner" />
              <label>Owner</label>
            </div>
            <div>
              <Field type="radio" name="accessibility" value="Restricted" />
              <label>Restricted</label>
            </div>
            <div>
              <Field type="radio" name="accessibility" value="Everyone" />
              <label>Everyone</label>
            </div>
            <ErrorMessage name="accessibility" />
          </div>
          <button type="submit">Create</button>
        </Form>
      </Formik>

      {primaryForm?.visibility === "Restricted" ||
      primaryForm?.accessibility === "Restricted" ? (
        <Formik
          onSubmit={onSubmit2}
          validationSchema={validationSchema2}
          initialValues={initialValues2}
        >
          <Form style={{ outline: "3px solid blue" }}>
            {primaryForm?.visibility === "Restricted" ? (
              <FieldArray name="visibleTo">
                {({ push, remove, form: { values } }) => (
                  <>
                    {values.visibleTo.map((item, index) => (
                      <div key={index}>
                        <Field
                          name={`visibleTo.${index}`}
                          placeholder="Enter the UserName"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            remove(index);
                          }}
                        >
                          {" "}
                          Remove
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        push("");
                      }}
                    >
                      Add
                    </button>
                  </>
                )}
              </FieldArray>
            ) : (
              ""
            )}
            {primaryForm?.accessibility === "Restricted" ? (
              <FieldArray name="accessibleTo">
                {({ push, remove, form: { values } }) => (
                  <>
                    {values.accessibleTo.map((item, index) => (
                      <div key={index}>
                        <Field
                          name={`accessibleTo.${index}`}
                          placeholder="Enter the UserName"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            remove(index);
                          }}
                        >
                          {" "}
                          Remove
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        push("");
                      }}
                    >
                      Add
                    </button>
                  </>
                )}
              </FieldArray>
            ) : (
              ""
            )}
            <button type="submit">Submit</button>
          </Form>
        </Formik>
      ) : (
        ""
      )}
    </>
  );
}
