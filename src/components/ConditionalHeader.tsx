"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import BlogNavbar from "@/components/BlogNavbar";

export default function ConditionalHeader() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // Show original Header only on homepage, BlogNavbar everywhere else
  return isHomePage ? <Header /> : <BlogNavbar />;
}
