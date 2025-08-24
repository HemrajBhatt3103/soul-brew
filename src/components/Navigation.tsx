"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { motion } from "framer-motion";
import { Menu, Coffee, ShoppingCart, MapPin, Phone, Mail } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Locations", href: "/locations" },
  { name: "Order Food", href: "/order-food" },
  { name: "Coffee & Brunch", href: "/coffee-brunch" },
  { name: "Shop", href: "/shop" },
  { name: "Contact Us", href: "/contact" },
  { name: "About Us", href: "/about" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-coffee-brown" />
              <span className="font-serif text-xl font-bold text-coffee-brown">
                Soul Brew Coffee
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <motion.div key={item.name} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-slate-gray hover:text-coffee-brown transition-colors relative group"
                >
                  {item.name}
                  <motion.div 
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mustard group-hover:w-full transition-all duration-300"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                  />
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Order Now CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild size="sm" className="bg-mustard text-coffee-brown hover:bg-mustard/90">
                <Link href="/order-food">Order Now</Link>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-4">
                <div className="flex items-center space-x-2 pb-4 border-b">
                  <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                    <Coffee className="h-6 w-6 text-coffee-brown" />
                  </motion.div>
                  <span className="font-serif text-lg font-bold text-coffee-brown">
                    Soul Brew Coffee
                  </span>
                </div>
                
                {navigation.map((item) => (
                  <motion.div key={item.name} whileHover={{ x: 10 }} transition={{ duration: 0.2 }}>
                    <Link
                      href={item.href}
                      className="text-base font-medium text-slate-gray hover:text-coffee-brown transition-colors py-2 block"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                
                <div className="pt-4 border-t">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button asChild className="w-full bg-mustard text-coffee-brown hover:bg-mustard/90">
                      <Link href="/order-food" onClick={() => setIsOpen(false)}>
                        Order Now
                      </Link>
                    </Button>
                  </motion.div>
                </div>

                <div className="pt-4 space-y-3 text-sm text-muted-foreground">
                  <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>Multiple Locations</span>
                    </div>
                  </motion.div>
                  <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>(555) 123-4567</span>
                    </div>
                  </motion.div>
                  <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>hello@soulbrewcoffee.com</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}