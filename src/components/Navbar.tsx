"use client";

import { useState } from "react";
import {
  Button,
  Link,
  Navbar as HeroNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle
} from "@heroui/react";
import { RiArrowRightLine } from "react-icons/ri";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Blog", href: "#blog" },
  { label: "Team", href: "#team" },
  { label: "Career", href: "#career" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");

  return (
    <HeroNavbar
      className="neu-navbar px-3 sm:px-6"
      classNames={{
        wrapper: "max-w-7xl px-0",
        item: "data-[active=true]:text-primary"
      }}
      height="72px"
      isBlurred={false}
      isMenuOpen={isMenuOpen}
      maxWidth="full"
      position="sticky"
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarContent justify="start">
        <NavbarMenuToggle aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"} className="lg:hidden" />
        <NavbarBrand className="gap-3">
          <Link aria-label="VINMOC home" className="gap-3" color="foreground" href="#home" onPress={() => setActiveItem("Home")}>
            <span className="neu-icon-circle flex !h-8 !w-8 items-center justify-center rounded-full">
              <span className="block h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="gradient-text font-heading text-[28px] font-bold leading-none">VINMOC</span>
          </Link>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden gap-0.5 lg:flex" justify="center">
        {navItems.map((item) => {
          const isActive = activeItem === item.label;

          return (
            <NavbarItem key={item.label} isActive={isActive}>
              <Link
                className={`group relative rounded-full px-3 py-2 text-[14px] font-medium text-[#4A5568] transition-colors hover:text-primary xl:px-4 xl:text-[15px] ${
                  isActive ? "neu-pressed text-primary" : ""
                }`}
                color="foreground"
                href={item.href}
                onPress={() => setActiveItem(item.label)}
              >
                {item.label}
                {!isActive ? (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-primary to-secondary transition-transform duration-200 group-hover:scale-x-100" />
                ) : null}
              </Link>
            </NavbarItem>
          );
        })}
      </NavbarContent>

      <NavbarContent justify="end">
        <NavbarItem className="hidden sm:flex">
          <Button
            as={Link}
            className="neu-btn-primary h-11 px-6 text-[15px] font-semibold"
            endContent={<RiArrowRightLine aria-hidden size={18} />}
            href="#contact"
            radius="full"
            size="md"
            onPress={() => setActiveItem("Contact")}
          >
            Book a Meeting
          </Button>
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu className="neu-bg border-t border-white/60 pt-4">
        {navItems.map((item) => (
          <NavbarMenuItem key={item.label}>
            <Link
              className="neu-flat mb-3 block w-full rounded-2xl px-5 py-4 text-[15px] font-semibold text-[#4A5568]"
              href={item.href}
              onPress={() => {
                setActiveItem(item.label);
                setIsMenuOpen(false);
              }}
            >
              {item.label}
            </Link>
          </NavbarMenuItem>
        ))}
        <NavbarMenuItem>
          <Button
            as={Link}
            className="neu-btn-primary mt-2 w-full text-[15px] font-semibold"
            endContent={<RiArrowRightLine aria-hidden size={18} />}
            href="#contact"
            radius="full"
            onPress={() => {
              setActiveItem("Contact");
              setIsMenuOpen(false);
            }}
          >
            Book a Meeting
          </Button>
        </NavbarMenuItem>
      </NavbarMenu>
    </HeroNavbar>
  );
}
