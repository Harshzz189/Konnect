import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeError } from "./Slices/errorSlice";

export function ErrorNotifier() {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.errors);
  console.log(data);
  useEffect(() => {
    if (data.mount) {
      const timer = setTimeout(() => {
        dispatch(removeError());
      }, 5000);
      return () => clearTimeout(timer);
    } else {
      return;
    }
  }, [data]);
  return (
    <>
      {data.mount ? (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            minWidth: "280px",
            maxWidth: "400px",
            backgroundColor: "#000",
            color: "#fff",
            padding: "18px 20px",
            border: "1px solid #444",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
            zIndex: 9999,
          }}
        >
          <h4
            style={{
              margin: 0,
              fontSize: "14px",
              fontWeight: 500,
              lineHeight: 1.5,
              overflowWrap: "anywhere",
            }}
          >
            {data.error ? data.error : data.success}
          </h4>

          <button
            onClick={() => dispatch(removeError())}
            style={{
              background: "transparent",
              color: "#fff",
              border: "1px solid #555",
              borderRadius: "6px",
              padding: "5px 9px",
              cursor: "pointer",
              fontSize: "13px",
              flexShrink: 0,
            }}
          >
            X
          </button>
        </div>
      ) : (
        ""
      )}
    </>
  );
}
