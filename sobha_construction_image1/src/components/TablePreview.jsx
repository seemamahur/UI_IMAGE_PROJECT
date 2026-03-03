import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";

export default function TablePreview({ data }) {
  return (
    <div className="mt-12">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Table Preview
      </h2>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              {[
                "Tower",
                "Unit",
                "Apartment",
                "Typology",
                "Quantity",
                "Priority",
                "Configured",
                "Last Updated",
              ].map((h) => (
                <th
                  key={h}
                  className="text-left py-4 px-6 font-medium text-gray-600"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((row, i) => (
              <tr
                key={i}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="py-4 px-6">{row.tower}</td>
                <td className="py-4 px-6">{row.unit}</td>
                <td className="py-4 px-6">{row.apartment}</td>
                <td className="py-4 px-6">{row.typology}</td>
                <td className="py-4 px-6">{row.quantity}</td>

                <td
                  className={`py-4 px-6 font-medium ${
                    row.priority === "High"
                      ? "text-red-500"
                      : row.priority === "Medium"
                      ? "text-yellow-500"
                      : "text-green-500"
                  }`}
                >
                  {row.priority}
                </td>

                <td className="py-4 px-6">
                  {row.configured ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-400" />
                  )}
                </td>

                <td className="py-4 px-6">{row.lastUpdated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}