"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Coffee, MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Press", href: "/press" },
    { name: "Contact", href: "/contact" },
    { name: "Site Map", href: "/sitemap" },
  ],
  services: [
    { name: "Shop", href: "/shop" },
    { name: "Locations", href: "/locations" },
    { name: "Order Food", href: "/order-food" },
    { name: "Catering", href: "/catering" },
  ],
};

const socialLinks = [
  { name: "Facebook", href: "https://facebook.com/soulbrewcoffee", icon: Facebook },
  { name: "Instagram", href: "https://instagram.com/soulbrewcoffee", icon: Instagram },
  { name: "Twitter", href: "https://twitter.com/soulbrewcoffee", icon: Twitter },
  { name: "YouTube", href: "https://youtube.com/soulbrewcoffee", icon: Youtube },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

export default function Footer() {
  return (
    <footer className="bg-coffee-brown text-cream">
      <div className="container mx-auto px-4 py-12">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Brand Section */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <div className="flex items-center space-x-2">
              <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                <Coffee className="h-8 w-8 text-cream" />
              </motion.div>
              <span className="font-serif text-xl font-bold">Soul Brew Coffee</span>
            </div>
            <p className="text-sm text-cream/80 leading-relaxed">
              Your urban, artsy destination for premium coffee, delicious brunch, and community vibes. 
              Experience the perfect blend of flavor and atmosphere.
            </p>
            <div className="space-y-2 text-sm">
              <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-mustard" />
                  <span>Multiple Locations</span>
                </div>
              </motion.div>
              <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-mustard" />
                  <span>(555) 123-4567</span>
                </div>
              </motion.div>
              <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-mustard" />
                  <span>hello@soulbrewcoffee.com</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Company Links */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h3 className="font-serif text-lg font-semibold">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <motion.li key={link.name} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                  <Link 
                    href={link.href}
                    className="text-sm text-cream/80 hover:text-mustard transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services Links */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h3 className="font-serif text-lg font-semibold">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <motion.li key={link.name} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                  <Link 
                    href={link.href}
                    className="text-sm text-cream/80 hover:text-mustard transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h3 className="font-serif text-lg font-semibold">Stay Connected</h3>
            <p className="text-sm text-cream/80">
              Subscribe to our newsletter for exclusive offers and updates.
            </p>
            <div className="space-y-3">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-coffee-brown border-cream/20 text-cream placeholder:text-cream/50"
              />
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  size="sm" 
                  className="w-full bg-mustard text-coffee-brown hover:bg-mustard/90"
                >
                  Subscribe
                </Button>
              </motion.div>
            </div>
            
            {/* Social Media */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium">Follow Us</h4>
              <div className="flex space-x-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.div key={social.name} whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                      <Link
                        href={social.href}
                        className="p-2 bg-cream/10 rounded-full hover:bg-mustard transition-colors inline-block"
                        aria-label={social.name}
                      >
                        <Icon className="h-4 w-4 text-cream" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          className="mt-12 pt-8 border-t border-cream/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-cream/60">
              © 2024 Soul Brew - All Rights Reserved | Powered by: New Paltz Marketing
            </p>
            <div className="flex space-x-6 text-sm">
              <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                <Link href="/privacy" className="text-cream/60 hover:text-cream transition-colors inline-block">
                  Privacy Policy
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                <Link href="/terms" className="text-cream/60 hover:text-cream transition-colors inline-block">
                  Terms of Service
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}