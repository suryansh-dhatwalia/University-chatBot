"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "./resizable-navbar";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function NavbarDemo() {
  const navigate = useNavigate();

  const navItems = [
    { name: "Features", link: "#features" },
    { name: "Developers", link: "#developers" },
    { name: "Company", link: "#company" },
    { name: "Changelog", link: "#changelog" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative">

      {/* Pastel blobs */}
      <div className="pointer-events-none absolute -top-24 left-10 h-40 w-40 bg-[#FFCBDD]/40 blur-2xl rounded-full" />
      <div className="pointer-events-none absolute top-10 right-10 h-40 w-40 bg-[#E7D6FF]/40 blur-2xl rounded-full" />

      <Navbar>
        <NavBody>
          <NavbarLogo />
          <NavItems items={navItems} />

          <div className="flex items-center gap-2">
            <NavbarButton as="button" variant="ghost" onClick={() => navigate("/login")}>
              Login
            </NavbarButton>

            <NavbarButton as="button" variant="solid" onClick={() => navigate("/signup")}>
              Sign Up
            </NavbarButton>
          </div>
        </NavBody>

        {/* MOBILE NAV */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu isOpen={isMobileMenuOpen}>
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                className="py-2 text-[#6B4E72] hover:text-[#3A1F47]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}

            <div className="flex w-full gap-3 pt-4 border-t border-[#E7D6FF]">

              <NavbarButton
                as="button"
                className="w-full"
                variant="ghost"
                onClick={() => navigate("/login")}
              >
                Login
              </NavbarButton>

              <NavbarButton
                as="button"
                className="w-full"
                variant="solid"
                onClick={() => navigate("/signup")}
              >
                Sign Up
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}