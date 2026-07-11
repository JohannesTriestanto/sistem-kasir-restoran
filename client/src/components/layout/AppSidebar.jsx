"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Tags,
  UtensilsCrossed,
  ShoppingCart,
  ReceiptText,
} from "lucide-react";

import "./sidebar.css";

export default function AppSidebar() {
  const pathname = usePathname();

  const menus = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Categories",
      href: "/categories",
      icon: Tags,
    },
    {
      title: "Menus",
      href: "/menus",
      icon: UtensilsCrossed,
    },
    {
      title: "Transactions",
      href: "/transactions",
      icon: ShoppingCart,
    },
    {
      title: "History",
      href: "/history",
      icon: ReceiptText,
    },
  ];

  return (
    <aside className="sidebar-container">
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="sidebar-brand-logo">
          POS
        </div>

        <div>
          <h1 className="sidebar-brand-title">
            Restaurant POS
          </h1>

          <p className="sidebar-brand-subtitle">
            Sistem Kasir Restoran
          </p>
        </div>
      </div>

      {/* Menu */}
      <nav className="sidebar-navigation">
        {menus.map((menu) => {
          const Icon = menu.icon;

          const isActive =
            pathname === menu.href;

          return (
            <Link
              key={menu.title}
              href={menu.href}
              className={`sidebar-menu-item ${
                isActive
                  ? "sidebar-menu-active"
                  : ""
              }`}
            >
              <Icon size={20} />

              <span>{menu.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <span>Restaurant POS v1.0</span>
      </div>
    </aside>
  );
}