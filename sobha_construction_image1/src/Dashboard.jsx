import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import TopNavbar from "./components/TopNavbar";
import TablePreview from "./components/TablePreview";

import {
  Home, Settings, Eye, Upload, FileText, Plus, Search, User,
  Layers, Building2, Building, LayoutGrid, ListChecks, ListTree,
  DoorOpen, FileBox, Boxes, CheckCircle2, XCircle
} from "lucide-react";

const projects = ["The Crest", "Crest Grande", "Waves Opulence"];

const statsCards = [
  { icon: Layers, label: "Divisions", value: 4, color: "bg-indigo-500" },
  { icon: Building2, label: "Sub-divisions", value: 10, color: "bg-sky-500" },
  { icon: Building, label: "Towers", value: 4, color: "bg-blue-500" },
  { icon: LayoutGrid, label: "Levels", value: 32, color: "bg-amber-400" },
  { icon: ListChecks, label: "Activities", value: 245, color: "bg-orange-400" },
  { icon: ListTree, label: "Sub-activities", value: 384, color: "bg-red-400" },
  { icon: DoorOpen, label: "Apartments", value: 96, color: "bg-teal-400" },
  { icon: FileBox, label: "Appointments", value: 98, color: "bg-yellow-400" },
  { icon: Boxes, label: "Typologies", value: 420, color: "bg-green-500" },
  { icon: DoorOpen, label: "% Configured", value: 25, color: "bg-teal-400" },
  { icon: CheckCircle2, label: "% Ponfigured", value: 25, color: "bg-purple-500" },
];

const tableData = [
  { tower: "A", unit: 1, apartment: "A101", typology: "2 BHK Type B", quantity: "95 m²", priority: "High", configured: true, lastUpdated: "08-Apr-2025" },
  { tower: "A", unit: 2, apartment: "A208", typology: "3 BHK Type A", quantity: "125 m²", priority: "Medium", configured: false, lastUpdated: "" },
  { tower: "B", unit: 1, apartment: "B204", typology: "1 BHK Type A", quantity: "55 m²", priority: "Low", configured: true, lastUpdated: "07-Apr-2025" },
];

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{label}</p>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [activeProject, setActiveProject] = useState(0);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-sans">

      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <main className="flex-1 p-10 overflow-auto">

        {/* Header */}
        <TopNavbar />

        {/* Project Tabs */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          {projects.map((p, i) => (
            <button
              key={i}
              onClick={() => setActiveProject(i)}
              className={`py-6 rounded-2xl text-lg font-semibold transition shadow-sm
                ${i === activeProject
                  ? "bg-white shadow-md border border-gray-200 text-gray-900"
                  : "bg-white/70 border border-gray-100 text-gray-500 hover:bg-white hover:shadow-md"}
              `}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 auto-rows-fr">

  {/* Row 1 - 4 normal cards */}
  {statsCards.slice(0, 4).map((s, i) => (
    <StatCard key={i} {...s} />
  ))}

  {/* Row 2 - 3 normal cards */}
  {statsCards.slice(4, 7).map((s, i) => (
    <StatCard key={i} {...s} />
  ))}

  {/* Progress Card - Right side of Row 2 & 3 */}
  <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100
                  flex flex-col items-center justify-center
                  row-span-2 col-start-4 row-start-2">

    <div className="relative w-32 h-32">
      <svg className="w-full h-full -rotate-90">
        <circle
          cx="64"
          cy="64"
          r="56"
          stroke="#e5e7eb"
          strokeWidth="12"
          fill="none"
        />
        <circle
          cx="64"
          cy="64"
          r="56"
          stroke="#4f46e5"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${78 * 3.52} ${100 * 3.52}`}
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-indigo-600">78%</span>
      </div>
    </div>

    <p className="mt-4 text-gray-500 font-medium">
      Ponfigured
    </p>
  </div>

  {/* Row 3 - 3 normal cards */}
  {statsCards.slice(7, 10).map((s, i) => (
    <StatCard key={i + 7} {...s} />
  ))}

</div>

        {/* Table */}
        <TablePreview data={tableData} />

      </main>
    </div>
  );
}