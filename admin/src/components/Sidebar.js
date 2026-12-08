"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Users,
  Newspaper,
  BarChart3,
  MessageSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  List,
} from "lucide-react";

const NAV = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    id: "products",
    label: "Products",
    icon: Package,
    children: [
      { label: "All products", href: "/products", icon: List },
      { label: "Add product", href: "/products/new", icon: Plus },
    ],
  },
  {
    id: "categories",
    label: "Categories",
    href: "/categories",
    icon: Tags,
  },
  {
    id: "orders",
    label: "Orders",
    href: "/orders",
    icon: ShoppingCart,
  },
  {
    id: "customers",
    label: "Customers",
    href: "/customers",
    icon: Users,
  },
  {
    id: "support",
    label: "Support chat",
    href: "/support",
    icon: MessageSquare,
  },
  {
    id: "news",
    label: "News / Events",
    href: "/news",
    icon: Newspaper,
  },
  {
    id: "analytics",
    label: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
];

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Sidebar({ collapsed, onToggle }) {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = useState({ products: true });

  useEffect(() => {
    if (pathname.startsWith("/products")) {
      setOpenGroups((prev) => ({ ...prev, products: true }));
    }
  }, [pathname]);

  const toggleGroup = (id) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside
      className={`sticky top-0 flex h-screen shrink-0 flex-col border-r border-sidebar-edge bg-sidebar text-white transition-[width] duration-300 ease-out ${
        collapsed ? "w-[76px]" : "w-[260px]"
      }`}
    >
      <div className="flex h-16 items-center justify-between gap-2 border-b border-white/10 px-3">
        {!collapsed ? (
          <div className="min-w-0 pl-1">
            <p className="truncate text-lg font-semibold tracking-tight">IndoSpark</p>
            <p className="truncate text-[11px] uppercase tracking-[0.14em] text-white/45">
              Admin
            </p>
          </div>
        ) : (
          <span className="mx-auto text-sm font-bold text-brand">IS</span>
        )}
        <button
          type="button"
          onClick={onToggle}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="admin-scroll flex-1 space-y-1 overflow-y-auto px-2 py-4">
        {NAV.map((item) => {
          const Icon = item.icon;

          if (item.children) {
            const open = openGroups[item.id];
            const childActive = item.children.some((c) => isActive(pathname, c.href));

            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (collapsed) onToggle();
                    toggleGroup(item.id);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                    childActive
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={18} className="shrink-0" />
                  {!collapsed ? (
                    <>
                      <span className="flex-1 text-left font-medium">{item.label}</span>
                      <ChevronDown
                        size={15}
                        className={`transition ${open ? "rotate-0" : "-rotate-90"}`}
                      />
                    </>
                  ) : null}
                </button>

                {!collapsed && open ? (
                  <div className="mt-1 space-y-1 border-l border-white/10 ml-5 pl-2">
                    {item.children.map((child) => {
                      const ChildIcon = child.icon;
                      const active = isActive(pathname, child.href);
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition ${
                            active
                              ? "bg-brand text-white"
                              : "text-white/65 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          <ChildIcon size={15} />
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          }

          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                active
                  ? "bg-brand text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed ? <span className="font-medium">{item.label}</span> : null}
            </Link>
          );
        })}
      </nav>

      {!collapsed ? (
        <div className="border-t border-white/10 p-3 text-[11px] leading-relaxed text-white/40">
          Media uploads → Cloudflare R2
          <br />
          Catalog data → MongoDB
        </div>
      ) : null}
    </aside>
  );
}
