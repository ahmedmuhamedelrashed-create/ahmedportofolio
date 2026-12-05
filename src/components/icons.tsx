"use client";

import React from "react";

// Support size prop to align with lucide-react signatures
interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const Github: React.FC<IconProps> = ({ size, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size || "1em"}
    height={size || "1em"}
    stroke="currentColor"
    fill="none"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const Behance: React.FC<IconProps> = ({ size, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size || "1em"}
    height={size || "1em"}
    fill="currentColor"
    {...props}
  >
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12s4.48 10 10 10 10-4.48 10-10zm-13.8 3.5h-2v-7h2c1.2 0 2 .7 2 1.8 0 .8-.5 1.4-1.2 1.6.9.2 1.4.9 1.4 1.8 0 1.1-.9 1.8-2.2 1.8zm6.5-3.5h-3.5c0 .9.6 1.4 1.4 1.4.5 0 .9-.2 1.1-.6h1.2c-.3 1-.1 2.3-2.3 2-2.1 0-3.6-1.5-3.6-3.6s1.5-3.6 3.6-3.6 3.5 1.5 3.5 3.6c0 .3 0 .6-.1.8zm-1.2-1c0-.8-.5-1.3-1.2-1.3-.7 0-1.2.5-1.3 1.3h2.5zM14.7 8h3v.8h-3V8zm-6.5 2c0-.5-.3-.9-.9-.9h-.8v1.7h.8c.6 0 .9-.4.9-.8zm0 2.5c0-.6-.4-.9-1-.9h-.8V14h.8c.6 0 1-.3 1-.9z" />
  </svg>
);
