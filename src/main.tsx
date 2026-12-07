import { Component, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

/* Страховка от «белого экрана»: если что-то пойдёт не так,
   показываем понятное сообщение вместо пустой страницы. */
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("Ошибка приложения:", error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          padding: 24,
          textAlign: "center",
          background: "#14100d",
          color: "#f4e9d8",
          fontFamily: "'Manrope', system-ui, sans-serif",
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            border: "1px solid rgba(216,184,119,.45)",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            fontFamily: "Georgia, serif",
            fontSize: 26,
            color: "#e0b56d",
          }}
        >
          42
        </div>
        <h1 style={{ margin: 0, fontFamily: "Georgia, serif", fontWeight: 500, fontSize: 26 }}>
          Нужно обновить страницу
        </h1>
        <p style={{ margin: 0, maxWidth: 420, fontSize: 14, lineHeight: 1.7, color: "#d6c2a4" }}>
          Что-то помешало сайту загрузиться. Попробуйте открыть его в современном
          браузере (Chrome, Safari, Firefox или Edge) и обновить страницу.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            marginTop: 6,
            padding: "12px 24px",
            border: 0,
            borderRadius: 999,
            background: "linear-gradient(135deg, #f3d89d, #e0a344 48%, #c98730)",
            color: "#26180d",
            fontSize: 13,
            fontWeight: 800,
            cursor: "pointer",
          }}
        >
          Обновить страницу
        </button>
      </div>
    );
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

/* Сигнал для экрана загрузки: приложение смонтировалось успешно. */
document.documentElement.setAttribute("data-app-ready", "1");
document.documentElement.setAttribute("data-app-boot", "module");
