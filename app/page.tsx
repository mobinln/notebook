"use client";

import { useEffect, useState } from "react";
import LoginPage from "@/components/login";
import NotePage from "@/components/note";

export default function Home() {
  const [status, setStatus] = useState<
    "idle" | "unauthorized" | "authorized" | "loading"
  >("idle");

  useEffect(() => {
    fetch("/api/me")
      .then((r) => r.json())
      .then((r) => {
        if (r.details === "ok") {
          setStatus("authorized");
        } else {
          setStatus("unauthorized");
        }
      })
      .catch(() => {
        setStatus("unauthorized");
      });
  }, []);

  if (status === "loading") {
    return null;
  }

  if (status === "unauthorized") {
    return (
      <LoginPage
        onLogin={() => {
          setStatus("authorized");
        }}
      />
    );
  }

  return <NotePage />;
}
