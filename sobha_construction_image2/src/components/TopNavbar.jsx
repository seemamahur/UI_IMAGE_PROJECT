import React from "react";
import { Search, User ,ChevronDown } from "lucide-react";

export default function TopNavbar() {
  return (
    <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Configuration Reports</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input defaultValue="Sortipure.IScrat"
              className="pl-9 pr-8 py-2 border border-gray-200 rounded-lg text-sm bg-white w-52 outline-none" />
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>
  );
}