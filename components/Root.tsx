"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Nav from "./Nav";

function ScrollToTop() {
  const pathname = usePathname();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Root({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollToTop />
      <Nav />
      {children}
    </>
  );
}
