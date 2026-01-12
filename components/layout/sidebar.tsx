"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Database, User, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { sidebarVariants, sidebarContentVariants } from "@/lib/animation-variants";
import { springConfig } from "@/lib/animation-config";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const sidebarItems = [
  { id: 1, name: "Mike Braham", type: "user" },
  { id: 2, name: "Alex Johnson", type: "user" },
  { id: 3, name: "Sarah Thompson", type: "user" },
  { id: 4, name: "David Lee", type: "user" },
  { id: 5, name: "Emily Carter", type: "user" },
  { id: 6, name: "James Smith", type: "user" },
  { id: 7, name: "Laura White", type: "user" },
  { id: 8, name: "Chris Brown", type: "user" },
  { id: 9, name: "Jessica Green", type: "user" },
  { id: 10, name: "Daniel Harris", type: "user" },
  { id: 11, name: "Megan Clark", type: "user" },
  { id: 12, name: "Brian Lewis", type: "user" },
  { id: 13, name: "Samantha Hall", type: "user" },
  { id: 14, name: "Google", type: "company" },
  { id: 15, name: "Amazon", type: "company" },
  { id: 16, name: "LinkedIn", type: "company" },
  { id: 17, name: "LinkedIn", type: "company" },
  { id: 18, name: "LinkedIn", type: "company" },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="bg-gray-50 border-r flex flex-col overflow-hidden"
      initial={false}
      animate={isCollapsed ? "collapsed" : "expanded"}
      variants={shouldReduceMotion ? {} : sidebarVariants}
      transition={shouldReduceMotion ? undefined : springConfig.smooth}
    >
      <div className="p-2 border-b">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <motion.div
            animate={{ rotate: isCollapsed ? 0 : 180 }}
            transition={springConfig.smooth}
          >
            <ChevronRight className="h-4 w-4" />
          </motion.div>
        </Button>
      </div>

      <AnimatePresence mode="wait">
        {!isCollapsed && (
          <motion.div
            className="p-3"
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            animate={shouldReduceMotion ? {} : { opacity: 1 }}
            exit={shouldReduceMotion ? {} : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="flex items-center gap-2 mb-2"
              initial={shouldReduceMotion ? {} : { opacity: 0, x: -10 }}
              animate={shouldReduceMotion ? {} : { opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Database className="h-4 w-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">Imported Data</span>
            </motion.div>

            <div className="space-y-1">
              {sidebarItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  custom={shouldReduceMotion ? 0 : index}
                  initial="hidden"
                  animate="visible"
                  variants={shouldReduceMotion ? {} : sidebarContentVariants}
                  className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-100 rounded cursor-pointer group transition-colors"
                  whileHover={shouldReduceMotion ? {} : { x: 2 }}
                >
                  <motion.div
                    whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    {item.type === "user" ? (
                      <User className="h-3.5 w-3.5 text-blue-primary flex-shrink-0" />
                    ) : (
                      <Building className="h-3.5 w-3.5 text-gray-600 flex-shrink-0" />
                    )}
                  </motion.div>
                  <span className="text-sm text-gray-700 flex-1 truncate">{item.name}</span>
                  <motion.div
                    initial={{ opacity: 0, x: -5 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
