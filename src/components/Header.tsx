"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import menus from "@/data/menu";
import cn from "@/utils/classnames";

const DESKTOP_QUERY = "(min-width: 768px)";

const Header = () => {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const page = document.querySelectorAll<HTMLElement>("main, footer");
    const desktop = window.matchMedia(DESKTOP_QUERY);

    const close = () => setOpen(false);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    };

    page.forEach((element) => (element.inert = true));
    document.documentElement.classList.add("overflow-hidden");
    window.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", close);

    return () => {
      page.forEach((element) => (element.inert = false));
      document.documentElement.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="px-gutter relative flex items-center justify-between gap-6 py-3.5 md:py-[22px]">
      <Link
        href="/"
        className="relative z-30 py-2.5 font-semibold hover:underline"
        onClick={() => setOpen(false)}
      >
        Alfonsus Avianto
      </Link>

      <button
        ref={toggleRef}
        type="button"
        className="relative z-30 -mr-2.5 grid h-11 w-11 place-content-center gap-[7px] md:hidden"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Menu"}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span
          className={cn(
            "block h-0.5 w-6 rounded-sm bg-ink transition-transform motion-reduce:transition-none",
            open && "translate-y-[4.5px] rotate-45",
          )}
        />
        <span
          className={cn(
            "block h-0.5 w-6 rounded-sm bg-ink transition-transform motion-reduce:transition-none",
            open && "-translate-y-[4.5px] -rotate-45",
          )}
        />
      </button>

      <nav
        id="site-menu"
        aria-label="Main"
        className={cn(
          "max-md:px-gutter max-md:fixed max-md:inset-0 max-md:z-20 max-md:flex-col max-md:gap-1.5 max-md:overflow-y-auto max-md:bg-white max-md:pt-[104px]",
          "md:flex md:items-center md:gap-8",
          open ? "flex" : "hidden",
        )}
      >
        {menus.map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className={cn(
              "py-2.5 max-md:text-[32px] max-md:font-semibold max-md:leading-tight max-md:tracking-tight",
              index === menus.length - 1
                ? "md:rounded-[5px] md:bg-ink md:px-[18px] md:text-base md:font-medium md:text-white md:hover:bg-[#33373a]"
                : "hover:underline",
            )}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
