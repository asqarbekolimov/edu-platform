"use client";
import { useTheme } from "next-themes";
import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Moon, Sun } from "lucide-react";

function ModeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mount, setMount] = useState(false);

  useEffect(() => {
    setMount(true);
  }, []);

  return mount && resolvedTheme === "dark" ? (
    <Button
      size={"icon"}
      variant={"ghost"}
      onClick={() => setTheme("light")}
      aria-label="toggle-light-mode"
    >
      <Sun />
    </Button>
  ) : (
    <Button
      size={"icon"}
      variant={"ghost"}
      onClick={() => setTheme("dark")}
      aria-label="toggle-dark-mode"
    >
      <Moon />
    </Button>
  );
}

export default ModeToggle;
