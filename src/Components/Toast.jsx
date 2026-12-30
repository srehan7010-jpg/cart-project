import { useEffect, useState } from "react";
import "../Toast.css";

// Call this from anywhere: showToast("message", "success")
export const showToast = (message, type = "success") => {
  window.dispatchEvent(
    new CustomEvent("show-toast", { detail: { message, type } })
  );
};

export const Toast = () => {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let timer;
    const handleToast = (e) => {
      setToast(e.detail);
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 2500);
    };

    window.addEventListener("show-toast", handleToast);
    return () => {
      window.removeEventListener("show-toast", handleToast);
      clearTimeout(timer);
    };
  }, []);

  if (!toast) return null;

  return (
    <div className={`toast-card ${toast.type}`}>
      <span className="toast-icon">
        {toast.type === "success" ? "✅" : "🗑️"}
      </span>
      <p>{toast.message}</p>
      <button onClick={() => setToast(null)}>✕</button>
    </div>
  );
};