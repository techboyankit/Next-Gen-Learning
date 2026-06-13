"use client";

import { Home, BookOpen, BarChart3, Settings } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const items = [
{ id: "home", icon: Home, label: "Home" },
{ id: "courses", icon: BookOpen, label: "Courses" },
{ id: "analytics", icon: BarChart3, label: "Analytics" },
{ id: "settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
const [active, setActive] = useState("home");

return ( <nav className="hidden lg:flex w-64 border-r border-zinc-800 flex-col p-4"> <h2 className="text-xl font-bold mb-8">LearnX</h2>

  {items.map((item) => {
    const Icon = item.icon;

    return (
      <button
        key={item.id}
        onClick={() => setActive(item.id)}
        className="relative flex items-center gap-3 px-4 py-3 rounded-xl text-left"
      >
        {active === item.id && (
          <motion.div
            layoutId="active-nav"
            className="absolute inset-0 bg-zinc-800 rounded-xl"
          />
        )}

        <Icon className="relative z-10 w-5 h-5" />
        <span className="relative z-10">{item.label}</span>
      </button>
    );
  })}
</nav>

)};