import { useEffect, useRef, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const INACTIVITY_LIMIT = 15 * 60 * 1000;

function ProtectedLayout() {
  const navigate = useNavigate();
  const logoutStarted = useRef(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    let timeoutId;
    let active = true;

    const redirectToLogin = () => {
      if (active) {
        navigate("/login", { replace: true });
      }
    };

    const logoutUser = async () => {
      if (logoutStarted.current) return;

      logoutStarted.current = true;
      clearTimeout(timeoutId);

      try {
        await fetch(`${API_URL}/api/auth/logout`, {
          method: "POST",
          credentials: "include",
        });
      } catch (error) {
        console.error("Logout error:", error);
      } finally {
        redirectToLogin();
      }
    };

    const resetTimer = () => {
      if (!active || logoutStarted.current) return;

      clearTimeout(timeoutId);
      timeoutId = setTimeout(logoutUser, INACTIVITY_LIMIT);
    };

    const verifySession = async () => {
      try {
        const response = await fetch(`${API_URL}/api/auth/me`, {
          credentials: "include",
          cache: "no-store",
        });

        if (!response.ok) {
          redirectToLogin();
          return;
        }

        if (active) {
          resetTimer();
          setCheckingSession(false);
        }
      } catch (error) {
        console.error("Session verification error:", error);
        redirectToLogin();
      }
    };

    const handlePageShow = () => {
      // Recheck authentication when restoring a page from browser history.
      setCheckingSession(true);
      verifySession();
    };

    const events = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];

    events.forEach((event) => window.addEventListener(event, resetTimer));

    window.addEventListener("pageshow", handlePageShow);

    verifySession();

    return () => {
      active = false;
      clearTimeout(timeoutId);

      events.forEach((event) => window.removeEventListener(event, resetTimer));

      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [navigate]);

  if (checkingSession) {
    return <div className="session-loading">Verifying your session...</div>;
  }

  return <Outlet />;
}

export default ProtectedLayout;
