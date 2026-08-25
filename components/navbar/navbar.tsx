"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { catalogIndex, mainNavLinks, topBarLinks } from "@/data/navigation";
import { searchProducts } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  const searchResults = searchQuery.length > 0 ? searchProducts(searchQuery).slice(0, 5) : [];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const isActiveCatalog = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-border shadow-sm" : ""
      )}
    >
      {/* Top strip */}
      <div className="bg-primary text-primary-foreground">
        <Container>
          <div className="flex h-7 items-center justify-between text-[11px] tracking-wide">
            <Link href="/" className="font-heading font-medium uppercase tracking-[0.15em] hover:opacity-80">
              {company.shortName}
            </Link>
            <div className="flex items-center gap-5">
              {topBarLinks.map((link) => (
                <Link key={link.href} href={link.href} className="hidden sm:inline hover:opacity-80">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Main header */}
      <div className={cn("bg-card transition-all duration-300", scrolled ? "py-2" : "py-4")}>
        <Container>
          {/* Mobile row */}
          <div className="flex items-center justify-between lg:hidden">
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </Button>
            <Link href="/" className="font-display text-lg tracking-[0.2em] text-primary">
              ESTATE
            </Link>
            <div className="flex items-center gap-0.5">
              <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setSearchOpen(!searchOpen)}>
                <Search className="h-[18px] w-[18px]" />
              </Button>
              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                <Link href="/cart" aria-label="Cart">
                  <ShoppingBag className="h-[18px] w-[18px]" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </Button>
            </div>
          </div>

          {/* Desktop layout */}
          <div className="hidden lg:block">
            <div className="flex items-start justify-between">
              <nav className="flex flex-1 items-center gap-1 pt-2">
                {mainNavLinks.slice(0, 3).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-heading px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <Link href="/" className="flex flex-col items-center px-8">
                <span className="font-display text-2xl tracking-[0.25em] text-primary transition-all duration-300">
                  ESTATE
                </span>
                <span className={cn(
                  "font-display tracking-[0.25em] text-primary transition-all duration-300",
                  scrolled ? "text-lg" : "text-2xl"
                )}>
                  SERVICES
                </span>
              </Link>

              <div className="flex flex-1 items-center justify-end gap-0.5 pt-2">
                {mainNavLinks.slice(3).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-heading px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-end gap-1 border-t border-border/60 pt-3">
              <div ref={searchRef} className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9"
                  onClick={() => setSearchOpen(!searchOpen)}
                  aria-label="Search"
                >
                  <Search className="h-[18px] w-[18px]" />
                </Button>
                {searchOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-80">
                    <form onSubmit={handleSearchSubmit}>
                      <Input
                        type="search"
                        placeholder="Search the catalog..."
                        className="h-10 border-border bg-card text-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus
                      />
                    </form>
                    {searchQuery.trim().length > 0 && (
                      <div className="mt-1 overflow-hidden rounded border border-border bg-card py-1 shadow-lg">
                        {searchResults.length > 0 ? (
                          searchResults.map((product) => (
                            <Link
                              key={product.id}
                              href={`/product/${product.slug}`}
                              className="flex items-center gap-3 px-3 py-2 transition-colors hover:bg-muted"
                              onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                            >
                              <div className="relative h-9 w-9 shrink-0 overflow-hidden border border-border">
                                <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="36px" />
                              </div>
                              <div>
                                <p className="text-sm font-medium">{product.name}</p>
                                <p className="text-xs text-muted-foreground">{formatPrice(product.salePrice ?? product.price)}</p>
                              </div>
                            </Link>
                          ))
                        ) : (
                          <div className="px-3 py-2.5 text-sm text-muted-foreground">No results found.</div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
              <Button variant="ghost" size="icon" asChild className="h-9 w-9">
                <Link href="/profile" aria-label="Account"><User className="h-[18px] w-[18px]" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                <Link href="/wishlist" aria-label="Wishlist">
                  <Heart className="h-[18px] w-[18px]" />
                  {wishlist.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                <Link href="/cart" aria-label="Cart">
                  <ShoppingBag className="h-[18px] w-[18px]" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </div>

      {/* Catalog index — desktop */}
      <div className="hidden border-t border-border bg-card lg:block">
        <Container>
          <nav className="flex items-center justify-center gap-1 overflow-x-auto py-2">
            {catalogIndex.map((item) => (
              <Link
                key={item.slug + item.number}
                href={item.href}
                className={cn(
                  "catalog-underline font-heading flex shrink-0 items-center gap-1.5 px-3 py-1 text-[11px] font-medium tracking-wider text-foreground/70 transition-colors hover:text-foreground",
                  isActiveCatalog(item.href) && "active text-foreground"
                )}
              >
                <span className="text-muted-foreground">{item.number}</span>
                <span>/</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </Container>
      </div>

      {/* Mobile search overlay */}
      {searchOpen && (
        <div className="border-t border-border bg-card px-4 py-3 lg:hidden">
          <form onSubmit={handleSearchSubmit}>
            <Input
              type="search"
              placeholder="Search the catalog..."
              className="h-10 border-border text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </form>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-card lg:hidden">
          <Container className="py-4">
            <ul className="space-y-1">
              {mainNavLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-heading block px-3 py-2.5 text-sm font-medium uppercase tracking-wider hover:text-accent"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-border pt-4">
              <p className="mb-3 px-3 text-[11px] font-medium uppercase tracking-widest text-muted-foreground">Catalog Index</p>
              <ul className="space-y-0.5">
                {catalogIndex.map((item) => (
                  <li key={item.slug + item.number}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-2 px-3 py-2 text-sm hover:text-accent"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="text-xs text-muted-foreground">{item.number}</span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 flex gap-2 border-t border-border pt-4">
              <Button variant="ghost" size="icon" asChild className="relative">
                <Link href="/wishlist"><Heart className="h-[18px] w-[18px]" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="/profile"><User className="h-[18px] w-[18px]" /></Link>
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
