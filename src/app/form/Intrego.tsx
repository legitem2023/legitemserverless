
"use client";

import React from "react";

const intregoData = {
  location: "Lokal ng Floodway",
  district: "Distrito ng Rizal",
  title: "SUGUAN SA ENTREGO",
  date: "JULY 24, 2026",
  time: "6:00 AM",
  names: [
    { id: 1, name: "RENONE MACABEBE JR." },
    { id: 2, name: "LORIME CASTROVERDE" },
    { id: 3, name: "JORGE SALAFRAÑA" },
    { id: 4, name: "AZER VILLARUEL" },
    { id: 5, name: "JOHN IVAN GUYO" },
    { id: 6, name: "MICKHO LESTER LIWANAG" },
  ],
};

export default function Intrego() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 text-gray-900">

      {/* Print Button */}
      <div className="mx-auto mb-5 flex max-w-5xl justify-end print:hidden">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 rounded-lg bg-green-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-900"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          Print Document
        </button>
      </div>

      {/* Document */}
      <div className="intrego-paper mx-auto w-full max-w-5xl bg-white p-6 shadow-lg md:p-12">

        {/* Header */}
        <header className="mb-10 text-center">
          <h2 className="text-base font-semibold leading-relaxed md:text-lg">
            {intregoData.location}
            <br />
            {intregoData.district}
          </h2>

          <h1 className="mt-8 text-xl font-extrabold tracking-wide md:text-2xl">
            {intregoData.title}
          </h1>
        </header>

        {/* Date and Time */}
        <div className="mb-5 flex items-center justify-between text-sm font-medium md:text-base">
          <span>
            PETSA: {intregoData.date}
          </span>

          <span>
            ORAS: {intregoData.time}
          </span>
        </div>

        {/* Names Table */}
        <div className="w-full">
          <table className="w-full table-fixed border-collapse border border-black">
            <thead>
              <tr className="text-center">
                <th className="w-[7%] border border-black px-2 py-3 text-sm font-bold">
                  No.
                </th>

                <th className="w-[42%] border border-black px-3 py-3 text-sm font-bold">
                  PANGALAN
                </th>

                <th className="w-[25.5%] border border-black px-2 py-3 text-sm font-bold">
                  PAGTANGGAP
                </th>

                <th className="w-[25.5%] border border-black px-2 py-3 text-sm font-bold">
                  PAGTUPAD
                </th>
              </tr>
            </thead>

            <tbody>
              {intregoData.names.map((person, index) => (
                <tr key={person.id}>
                  <td className="border border-black px-2 py-4 text-center text-sm">
                    {index + 1}.
                  </td>

                  <td className="border border-black px-3 py-4 text-sm font-bold">
                    {person.name}
                  </td>

                  <td className="border border-black px-2 py-4" />

                  <td className="border border-black px-2 py-4" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Print-specific CSS only */}
      <style jsx global>{`
        @page {
          size: A4 landscape;
          margin: 12mm;
        }

        @media print {
          html,
          body {
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          .intrego-paper {
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 5mm 8mm !important;
            box-shadow: none !important;
          }

          .intrego-paper header {
            margin-bottom: 10mm !important;
          }

          .intrego-paper table {
            page-break-inside: avoid;
          }

          .intrego-paper tr {
            page-break-inside: avoid;
          }

          .intrego-paper th,
          .intrego-paper td {
            border: 1px solid black !important;
          }

          .intrego-paper td {
            height: 12mm !important;
          }
        }
      `}</style>

    </div>
  );
}
