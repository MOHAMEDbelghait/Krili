"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// Typography helpers matching the Krili scale (size / weight / line-height)
const tw = {
  "display-xl": "text-[40px] leading-[1.1] font-bold",
  "display-lg": "text-[32px] leading-[1.15] font-bold",
  "heading-1": "text-[28px] leading-[1.2] font-semibold",
  "heading-2": "text-[24px] leading-[1.25] font-semibold",
  "heading-3": "text-[20px] leading-[1.3] font-semibold",
  title: "text-[16px] leading-[1.4] font-semibold",
  "body-large": "text-[16px] leading-[1.5] font-normal",
  body: "text-[14px] leading-[1.5] font-normal",
  caption: "text-[13px] leading-[1.4] font-normal",
  label: "text-[12px] leading-[1.4] font-semibold",
  button: "text-[14px] leading-[1.4] font-semibold",
} as const;

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      role="region"
      aria-roledescription="card"
      className={cn(
        "rounded-xl border border-border bg-surface shadow-sm",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col space-y-1.5 p-6", className)}
      {...props}
    />
  )
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(tw["heading-3"], "text-text-primary", className)}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(tw.body, "text-text-secondary", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center p-6 pt-0", className)}
      {...props}
    />
  )
);
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
