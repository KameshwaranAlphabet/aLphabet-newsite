
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight } from "lucide-react";
import { menuData, type MenuItem } from "@/lib/menu-data";
import { slugify } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function DesktopNav() {
  return (
    <nav className="relative flex items-center gap-2">
      {menuData.menu.map((item, index) => (
        <DesktopNavItem key={index} item={item} />
      ))}
    </nav>
  );
}

const DesktopNavItem = ({ item }: { item: MenuItem }) => {
  const [isOpen, setIsOpen] = useState(false);
  const key = Object.keys(item)[0];
  const value = item[key];
  const href = `/${slugify(key)}`;
  const hasSubmenu = Array.isArray(value);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (hasSubmenu) {
      e.preventDefault();
      setIsOpen(!isOpen);
    }
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => hasSubmenu && setIsOpen(true)}
      onMouseLeave={() => hasSubmenu && setIsOpen(false)}
    >
      <Link
        href={href}
        onClick={handleLinkClick}
        className="flex items-center gap-1 p-3 font-medium text-sm rounded-md transition-colors hover:bg-primary/10"
      >
        {key}
        {hasSubmenu && <ChevronDown className="h-4 w-4 transition-transform duration-200" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />}
      </Link>

      <AnimatePresence>
        {hasSubmenu && isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="absolute top-full left-0 pt-4 z-20"
          >
            <div className="bg-card backdrop-blur-xl shadow-2xl rounded-lg border text-card-foreground p-2 w-max min-w-[240px]">
              {value.map((childItem, index) => (
                <DesktopSubMenuItem
                  key={index}
                  item={childItem}
                  parentPath={href}
                  onClose={() => setIsOpen(false)}
                />
              ))}
            </div>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

const DesktopSubMenuItem = ({ item, parentPath, onClose }: { item: MenuItem, parentPath: string, onClose: () => void }) => {
    const [isSubmenuHovered, setIsSubmenuHovered] = useState(false);
    const key = Object.keys(item)[0];
    const value = item[key];
    const href = `${parentPath}/${slugify(key)}`;
    const hasNestedMenu = Array.isArray(value);
    
    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (hasNestedMenu) {
        e.preventDefault();
      } else {
        onClose();
      }
    };

    return (
        <li 
            className="relative"
            onMouseEnter={() => setIsSubmenuHovered(true)}
            onMouseLeave={() => setIsSubmenuHovered(false)}
        >
            <Link
                href={href}
                onClick={handleLinkClick}
                className="flex items-center justify-between p-2 text-sm rounded-md transition-colors hover:bg-primary hover:text-primary-foreground"
            >
                <span>{key}</span>
                {hasNestedMenu && <ChevronRight className="h-4 w-4" />}
            </Link>
            <AnimatePresence>
                {hasNestedMenu && isSubmenuHovered && (
                    <motion.ul
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                        className="absolute top-0 left-full ml-2 z-20"
                    >
                         <div className="bg-card backdrop-blur-xl shadow-2xl rounded-lg border text-card-foreground p-2 w-max min-w-[240px]">
                            {value.map((grandchildItem, index) => {
                                const grandchildKey = Object.keys(grandchildItem)[0];
                                const grandchildPath = `${href}/${slugify(grandchildKey)}`;
                                return (
                                    <li key={index}>
                                        <Link
                                            href={grandchildPath}
                                            onClick={onClose}
                                            className="block p-2 text-sm rounded-md transition-colors hover:bg-primary hover:text-primary-foreground"
                                        >
                                            {grandchildKey}
                                        </Link>
                                    </li>
                                );
                            })}
                        </div>
                    </motion.ul>
                )}
            </AnimatePresence>
        </li>
    );
};
