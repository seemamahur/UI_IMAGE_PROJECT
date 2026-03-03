import React, { useState } from "react";
import TablePreview from "./components/TablePreview";
import Sidebar from "./components/Sidebar";
import TopNavbar from "./components/TopNavbar";

import { Home, FileText, Upload, HelpCircle, Search, Download, ChevronDown } from "lucide-react";

const donutData = [
  { label: "Modified", value: 20, color: "#f5a623" },
  { label: "Config",   value: 30, color: "#4a90d9" },
  { label: "Pending",  value: 10, color: "#4caf82" },
];
const barData1 = [
  { label: "The Crest", value: 340 },
  { label: "Crest\nGrande", value: 260 },
  { label: "Waves\nOpulence", value: 140 },
];

const barData2 = [
  { label: "Gypsum\nCeiling", value: 460 },
  { label: "Final\nCoat", value: 350 },
  { label: "External\npainting", value: 300 },
  { label: "Floor\nTiling", value: 220 },
  { label: "Floor\nTiling", value: 170 },
];

const tableRows = [
  { date: "08.04.2025", project: "The Crest",    activity: "External Painting - Primer",      typology: "1 BHK Type A", action: "Added",    qty: 50,   priority: 70,  user: "Mohan K."  },
  { date: "08.04.2025", project: "The Crest",    activity: "Shadow Angle Fixing - Dry",       typology: "2 BHK Type A", action: "Modified", qty: "60 > 70", priority: 70, user: "Rajesh N." },
  { date: "08.04.2025", project: "Waves Opulence", activity: "Final Coat Paint",              typology: "3 BHK Type A", action: "Added",    qty: 120,  priority: 30,  user: "Anju R."   },
  { date: "08.04.2025", project: "Crest Grande", activity: "Gypsum Celling Framing - We",    typology: "2 BHK Type A", action: "Removed",  qty: "—",  priority: "—", user: "Akshat P." },
  { date: "08.04.2025", project: "Crest Grande", activity: "Floor Tiling",                   typology: "1 BHK Type B", action: "Added",    qty: 140,  priority: 140, user: "Akshat P." },
];

function DonutChart() {
  const size = 160, cx = 80, cy = 80, r = 55, stroke = 22;
  const circumference = 2 * Math.PI * r;
  const total = donutData.reduce((s, d) => s + d.value, 0);
  let offset = 0;

  return (
    <svg width={size} height={size}>
      {donutData.map((d, i) => {
        const dash = (d.value / total) * circumference;
        const gap = circumference - dash;
        const rotate = (offset / total) * 360 - 90;
        offset += d.value;
        return (
          <circle key={i} cx={cx} cy={cy} r={r}
            fill="none" stroke={d.color} strokeWidth={stroke}
            strokeDasharray={`${dash} ${gap}`}
            transform={`rotate(${rotate} ${cx} ${cy})`} />
        );
      })}
      <circle cx={cx} cy={cy} r={r - stroke / 2 - 2} fill="white" />
    </svg>
  );
}

function BarChart({ data, maxVal, yAxisValues }) {
  return (
    <div className="flex h-48 mt-4">
      {/* Y Axis */}
      <div className="flex flex-col justify-between text-[10px] text-gray-400 pr-2 pb-8">
        {yAxisValues.map((v, i) => (
          <span key={i}>{v}</span>
        ))}
      </div>

      {/* Bars Area */}
      <div className="flex items-end justify-around flex-1 border-l border-b border-gray-100 pb-8">
        {data.map((d, i) => (
          <div key={i} className="flex flex-col items-center w-full relative">
            <div
              className="w-8 bg-blue-500 rounded-t-sm"
              style={{ height: `${(d.value / maxVal) * 120}px` }}
            />
            {/* X Axis Labels positioned below the baseline */}
            <span className="absolute top-full mt-2 text-[10px] text-gray-500 text-center whitespace-pre-line leading-tight w-20">
              {d.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Select({ label }) {
  return (
    <div className="relative">
      <select className="appearance-none border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm bg-white text-gray-700 focus:outline-none cursor-pointer">
        <option>{label}</option>
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
    </div>
  );
}

export default function ConfigurationReports() {
  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">

      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <main className="flex-1 p-8">

        {/* Header */}
        <TopNavbar />

        {/* Filters */}
       {/* Filters */}
        <div className="flex items-end gap-x-2 gap-y-4 mb-8 flex-wrap">
          {/* Project Filter */}
          <div className="min-w-[140px]">
            <p className="text-[11px] font-medium text-gray-400 mb-1.5 uppercase tracking-tight">Project</p>
            <Select label="The Crest" />
          </div>

          {/* Date Range Filter */}
          <div className="min-w-[110px]">
            <p className="text-[11px] font-medium text-gray-400 mb-1.5 uppercase tracking-tight">Date Range</p>
            <div className="relative">
              <input 
                type="text" 
                defaultValue="1/1/2025"
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none w-full text-gray-700" 
              />
            </div>
          </div>

          {/* Division Filter */}
          <div className="min-w-[160px]">
            <p className="text-[11px] font-medium text-gray-400 mb-1.5 uppercase tracking-tight">Division, Sub-Divison</p>
            <Select label="Any -" />
          </div>

          {/* Activity Filter */}
          <div className="min-w-[160px]">
            <p className="text-[11px] font-medium text-gray-400 mb-1.5 uppercase tracking-tight">Activity / Sub-Activity</p>
            <Select label="Any -" />
          </div>

          {/* Typology Filter */}
          <div className="min-w-[100px]">
            <p className="text-[11px] font-medium text-gray-400 mb-1.5 uppercase tracking-tight">Typology</p>
            <Select label="All" />
          </div>

          {/* Spacer to push button to the right if needed, or just let it follow */}
          <div className="ml-auto">
            <button className="flex items-center gap-2 bg-[#1a2b4b] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-900 transition-colors shadow-sm">
              <Download className="w-4 h-4" /> Download PDF
            </button>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-3 gap-4 mb-6">

          {/* Donut Chart */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">% Typologies Configured</h3>
            <div className="flex flex-col items-center">
              <div className="relative">
                <DonutChart />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    {donutData.map((d, i) => (
                      <p key={i} className="text-xs font-bold" style={{ color: d.color }}>{d.value}%</p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-3">
                {donutData.map((d, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-xs text-gray-600">{d.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
       
          {/* Bar Chart 1 */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700">Configured Typologies per Project</h3>
            <BarChart
              data={barData1}
              maxVal={300}
              yAxisValues={[300, 200, 100, 0]}
            />
          </div>

          {/* Bar Chart 2 */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700">Quantity Configured per Activity</h3>
            <BarChart
              data={barData2}
              maxVal={400}
              yAxisValues={[400, 300, 200, 100]} // Added 0 for accuracy
            />
          </div>
        </div>

        {/* Table */}
         <TablePreview data={tableRows} />

      </main>
    </div>
  );
}