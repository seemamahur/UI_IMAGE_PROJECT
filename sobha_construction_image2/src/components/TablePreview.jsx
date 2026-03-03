import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";

export default function TablePreview({ data }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
    <table className="w-full text-sm">
      <thead className="bg-gray-50 border-b border-gray-100">
        <tr>
          {["Date","Project","Activity","Typology","Action","Quantity","Priority","User"].map(h => (
            <th key={h} className="text-left py-3 px-4 text-gray-600 font-medium">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50">
            <td className="py-3 px-4 text-gray-500">{row.date}</td>
            <td className="py-3 px-4 text-gray-700">{row.project}</td>
            <td className="py-3 px-4 text-gray-700">{row.activity}</td>
            <td className="py-3 px-4 text-gray-700">{row.typology}</td>
            <td className={`py-3 px-4 font-medium
              ${row.action === "Added" ? "text-green-600" :
                row.action === "Modified" ? "text-blue-600" : "text-red-500"}`}>
              {row.action}
            </td>
            <td className="py-3 px-4 text-gray-700">{row.qty}</td>
            <td className="py-3 px-4 text-gray-700">{row.priority}</td>
            <td className="py-3 px-4 text-gray-700">{row.user}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
  );
}