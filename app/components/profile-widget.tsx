"use client";

import { useState } from "react";
import { HelpCircle, User, Briefcase, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const tabs = ["About Me", "Experiences", "Recommended"] as const;

const tabIcons = {
  "About Me": User,
  "Experiences": Briefcase,
  "Recommended": Star,
};

const tabContent = {
  "About Me": `Hello! I'm Ayush Sawant, a full-stack web developer currently pursuing Computer Engineering at Don Bosco Institute of Technology, Mumbai. I'm passionate about building scalable applications with React, Node.js, and modern databases.

I'm currently in my 5th semester with a CGPA of 9.63/10. When I'm not coding, I'm either working on side projects, contributing to open-source, or mentoring peers as Assistant Technical Head at ACM DBIT. I'm actively seeking internship opportunities to apply my skills in real-world projects.`,

  "Experiences": `I'm currently serving as Assistant Technical Head at ACM DBIT, where I've been strengthening the technical foundation by enhancing our official website and providing backend support for Teknack 2025, our flagship event.

My key achievements include building RailChallan (improving railway operations efficiency by 40%) and LinkSpark (a developer networking platform with real-time collaboration). I'm certified in SQL (HackerRank) and Node.js (NamasteDev), with hands-on experience in full-stack development, API design, and database architecture.`,

  "Recommended": `Based on my skills and career goals, I'd recommend exploring:

- Full-stack development with React, Node.js, and TypeScript
- Scalable backend architecture and API design patterns
- Real-time applications using WebRTC and Socket.io
- Cloud technologies and DevOps practices
- AI/ML integration in web applications
- System design and distributed systems`,
};

export function ProfileWidget() {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>("About Me");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-widget rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-widget-lg"
    >
      {/* Header with icon - responsive sizing */}
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" />
        {/* Mobile: Show current user info */}
        <div className="lg:hidden flex items-center gap-3 ml-auto">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
            <span className="text-xs font-bold">AS</span>
          </div>
          <div>
            <p className="text-sm font-medium">Ayush Sawant</p>
            <p className="text-xs text-muted-foreground">Developer</p>
          </div>
        </div>
      </div>

      {/* Tabs - responsive layout */}
      <div className="bg-tab-inactive rounded-xl sm:rounded-2xl p-1 sm:p-2 mb-4 sm:mb-6">
        <div className="grid grid-cols-3 gap-1 sm:gap-2">
          {tabs.map((tab) => {
            const IconComponent = tabIcons[tab];
            return (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(tab)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`px-2 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 ${activeTab === tab
                    ? "bg-tab-active text-foreground shadow-widget-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-tab-active/50"
                  }`}
              >
                <IconComponent className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline">{tab}</span>
                <span className="xs:hidden">
                  {tab === "About Me" ? "About" : tab === "Experiences" ? "Exp" : "Rec"}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Content area - responsive sizing */}
      <div className="bg-tab-active rounded-xl sm:rounded-2xl p-4 sm:p-6 h-36 xs:h-40 sm:h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line text-sm sm:text-base">
              {tabContent[activeTab]}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}