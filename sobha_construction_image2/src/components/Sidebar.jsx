import React from "react";
import {
  Home, Settings, Eye, Upload, FileText, Plus,HelpCircle
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-44 bg-white border-r border-gray-200 flex flex-col">
    <div className="p-4 border-b border-gray-100">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-yellow-500 rounded flex items-center justify-center">
          <span className="text-white text-xs font-bold">S</span>
        </div>
        <div>
          <p className="text-xs font-bold text-gray-800 leading-none">SOBHA</p>
          <p className="text-[10px] text-gray-500">CONSTRUCTIONS</p>
        </div>
      </div>
    </div>

    <nav className="flex-1 p-3 space-y-1">
      {[
        { icon: Home,     label: "Dashboard", active: false },
        { icon: FileText, label: "Reports",   active: true  },
        { icon: Upload,   label: "Bulk Import",active: false },
      ].map(({ icon: Icon, label, active }) => (
        <a key={label} href__="#"
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors
            ${active ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"}`}>
          <Icon className="w-4 h-4" />{label}
        </a>
      ))}
    </nav>

    <div className="p-3 border-t border-gray-100">
      <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Help & Support</p>
      <a href__="#" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
        <HelpCircle className="w-4 h-4" />Help
      </a>
    </div>
  </aside>
  );
}