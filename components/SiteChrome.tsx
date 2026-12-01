"use client";

import type { ReactNode } from "react";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { ShoppingCartDrawer } from "@/components/ShoppingCartDrawer";

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <HomeHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <HomeFooter />
      <ShoppingCartDrawer />
    </>
  );
}
