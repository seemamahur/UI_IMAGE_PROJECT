import React from "react";
import {
  Home, Settings, Eye, Upload, FileText, Plus
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gradient-to-b from-[#1a1f2e] to-[#111522] text-white flex flex-col shadow-xl">
      
      <div className="p-6 border-b border-white/10">
        <h2 className="text-lg font-semibold tracking-wide">
          SOBHA <span className="font-light text-sm opacity-70">CONSTRUCTIONS</span>
        </h2>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {[
          { icon: Home, label: "Dashboard", active: true },
          { icon: Settings, label: "Start New Configuration" },
          { icon: Eye, label: "View Existing Configurations" },
          { icon: Upload, label: "Bulk Import" },
          { icon: FileText, label: "Reports" },
        ].map(({ icon: Icon, label, active }) => (
          <div
            key={label}
            className={`flex items-center gap-3 px-2 py-3 rounded-xl text-sm cursor-pointer transition
              ${active
                ? "bg-white/10 text-white"
                : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
          >
            <Icon className="w-5 h-5" />
            {label}
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-2">
        <p className="text-xs uppercase text-gray-500 tracking-wider px-2">
          Quick Actions
        </p>

        {[Plus, Upload, FileText].map((Icon, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-gray-400 hover:bg-white/5 hover:text-white cursor-pointer"
          >
            <Icon className="w-4 h-4" />
            {["New Configuration", "Bulk Import", "Reports"][i]}
          </div>
        ))}
      </div>

    </aside>
  );
}