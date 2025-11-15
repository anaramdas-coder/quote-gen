"use client";

import { useEffect } from "react";

export default function ErrorSuppressor() {
  useEffect(() => {
    // Suppress Web Locks API errors from Next.js dev overlay
    const originalError = window.console.error;
    window.console.error = function (...args: any[]) {
      const errorMessage = args.join(" ");
      // Suppress Web Locks API errors
      if (
        errorMessage.includes("lock() request could not be registered") ||
        (errorMessage.includes("InvalidStateError") &&
          errorMessage.includes("lock"))
      ) {
        return;
      }
      originalError.apply(console, args);
    };

    // Cleanup: restore original error handler on unmount
    return () => {
      window.console.error = originalError;
    };
  }, []);

  return null;
}

