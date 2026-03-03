import React from "react";
import { Search, User } from "lucide-react";

export default function TopNavbar() {
  return (
    <div className="flex items-center justify-between mb-10">
      <h1 className="text-3xl font-semibold text-gray-900">
        Welcome to Project Control
      </h1>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            defaultValue="The Crest"
            className="pl-10 pr-4 py-2.5 rounded-full border border-gray-200 bg-white text-sm w-64 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center shadow">
          <User className="w-5 h-5 text-gray-600" />
        </div>
      </div>
    </div>
  );
}