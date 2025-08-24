"use client";

import { motion } from "framer-motion";
import { Button, ButtonProps } from "@/components/ui/button";

const buttonVariants = {
  hover: { scale: 1.05, transition: { duration: 0.2 } },
  tap: { scale: 0.95, transition: { duration: 0.1 } }
};

export function AnimatedButton({ children, ...props }: ButtonProps) {
  return (
    <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
      <Button {...props}>
        {children}
      </Button>
    </motion.div>
  );
}