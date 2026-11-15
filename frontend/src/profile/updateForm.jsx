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
    <>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        <Form
          style={{ display: "flex", flexDirection: "column", width: "50%" }}
        >
          <Field placeholder="enter title here" name="title"></Field>
          <ErrorMessage name="title" />
          <Field
            placeholder="description"
            as="textarea"
            row={5}
            name="description"
          />
          <ErrorMessage name="description" />
          <div style={{ display: "flex" }}>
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
          <div style={{ display: "flex" }}>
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
          <div style={{ display: "flex" }}>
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
          <Form>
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
