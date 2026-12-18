"use client";

import { useEffect } from "react";

// Boots the storefront and admin views (src/client/storefront.js) once the page shell is on screen.
// The views render into #app, #hnav, #catnav and #proto and fetch their data from /api.
let started = false;

export default function Storefront() {
  useEffect(() => {
    if (started) return; // React strict mode runs effects twice in development
    started = true;
    import("@/client/storefront").then((m) => m.start());
  }, []);
  return null;
}
