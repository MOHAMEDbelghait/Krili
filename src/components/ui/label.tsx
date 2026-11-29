"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const tw = {
  label: "text-[12px] leading-[1.4]",
};

const Label = React.forwardRef<HTMLLabelElement, React.HTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(tw.label, "text-text-primary font-semibold", className)}
      {...props}
    />
  )
);
Label.displayName = "Label";

export { Label };
