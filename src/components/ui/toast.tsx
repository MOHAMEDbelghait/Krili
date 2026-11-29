"use client";

import { toast, Toaster } from "sonner";
import { useCallback } from "react";

export { toast };

export function useToast() {
  const show = useCallback(
    (
      message: string | React.ReactNode,
      options?: Parameters<typeof toast>[1]
    ) => {
      if (typeof message === "string") {
        return toast(message, options);
      }
      const renderToast = () => (
        <div>{message}</div>
      );
      return toast.custom(renderToast, options);
    },
    []
  );
  return { toast: show };
}

export function Toast() {
  return (
    <Toaster
      position="bottom-right"
      richColors
      className="pointer-events-auto"
      theme="light"
    />
  );
}
