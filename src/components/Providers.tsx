"use client";

import { ThemeProvider, useTheme } from "next-themes";
import { Theme } from "@radix-ui/themes";
import { useEffect, useState } from "react";

function RadixTheme({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Theme
      accentColor="indigo"
      grayColor="slate"
      radius="medium"
      appearance={mounted && resolvedTheme === "dark" ? "dark" : "light"}
    >
      {children}
    </Theme>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <RadixTheme>{children}</RadixTheme>
    </ThemeProvider>
  );
}
