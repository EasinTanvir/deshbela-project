"use client";

import { useEffect } from "react";
import { apiClient } from "@/lib/http/apiClient";

export default function ViewTracker({ articleId }) {
  useEffect(() => {
    const key = `viewed-${articleId}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    apiClient.post(`/articles/${articleId}/views`).catch(() => sessionStorage.removeItem(key));
  }, [articleId]);

  return null;
}
