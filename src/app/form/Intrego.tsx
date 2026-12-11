
"use client";

import React from "react";

const intregoData = {
  location: "Lokal ng Kadalagahan",
  district: "Distrito ng Rizal",
  title: "SUGUAN SA ENTREGO",
  date: "December 12, 2026",
  time: "6:00 AM",
  names: [
    { id: 1, name: "Robert Marquez" },
    { id: 2, name: "Ronald Pama" },
    { id: 3, name: "Federico Hernandez" }
  ],
};

export default function Intrego() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-gray-100 px-3 py-6 text-gray-900 md:px-8">

      {/* PRINT BUTTON - HIDDEN WHEN PRINTING */}
      <div className="mx-auto mb-5 flex max-w-[1100px] justify-center print:hidden">
        <button
          type="button"
          onClick={handlePrint}
          className="flex items-center gap-2 rounded-lg bg-black px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-gray-800 active:scale-95"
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

      {/* DOCUMENT */}
      <section className="intrego-paper mx-auto min-h-[750px] w-full max-w-[1100px] bg-white p-5 shadow-lg md:p-8">

        {/* HEADER */}
        <header className="relative flex min-h-[100px] items-center justify-center border-b border-gray-200 pb-3">

          {/* LOGO */}
          <div className="absolute left-0 top-1">
            <img
              src="/images.png"
              alt="SCAN International Logo"
              className="w-[120px] object-contain"
            />
          </div>

          {/* CENTER HEADER */}
          <div className="text-center leading-tight">

            <h1 className="text-sm font-bold uppercase tracking-wide">
              SCAN INTERNATIONAL
            </h1>

            <p className="mt-1 text-xs font-bold uppercase">
              {intregoData.district}
            </p>

            <p className="mt-1 text-[11px] uppercase">
              {intregoData.location}
            </p>

            <p className="mt-1 text-[10px] font-medium uppercase">
              {intregoData.title}
            </p>

          </div>

        </header>

        {/* DATE AND TIME */}
        <div className="mt-5 mb-3 grid grid-cols-2 items-center border border-gray-300 text-[11px] font-semibold">

          <div className="border-r border-gray-300 px-3 py-2">
            PETSA: {intregoData.date}
          </div>

          <div className="px-3 py-2">
            ORAS: {intregoData.time}
          </div>

        </div>

        {/* TABLE */}
        <div className="w-full">

          <table className="w-full table-fixed border-collapse border border-gray-400 text-[11px]">

            <colgroup>
              <col className="w-[7%]" />
              <col className="w-[43%]" />
              <col className="w-[25%]" />
              <col className="w-[25%]" />
            </colgroup>

            <thead>
              <tr className="bg-gray-50 text-center">

                <th className="border border-gray-400 px-1 py-2 font-bold">
                  No.
                </th>

                <th className="border border-gray-400 px-2 py-2 text-left font-bold">
                  PANGALAN
                </th>

                <th className="border border-gray-400 px-1 py-2 font-bold">
                  PAGTANGGAP
                </th>

                <th className="border border-gray-400 px-1 py-2 font-bold">
                  PAGTUPAD
                </th>

              </tr>
            </thead>

            <tbody>
              {intregoData.names.map((person, index) => (
                <tr key={person.id} className="h-[45px]">

                  <td className="border border-gray-400 px-1 text-center">
                    {index + 1}.
                  </td>

                  <td className="border border-gray-400 px-2 font-semibold">
                    {person.name}
                  </td>

                  <td className="border border-gray-400"></td>

                  <td className="border border-gray-400"></td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </section>

      {/* PRINT CSS ONLY */}
      <style jsx global>{`
        @page {
          size: A4 landscape;
          margin: 10mm;
        }

        @media print {

          html,
          body {
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          /* HIDE EVERYTHING EXCEPT DOCUMENT */
          body * {
            visibility: hidden !important;
          }

          .intrego-paper,
          .intrego-paper * {
            visibility: visible !important;
          }

          /* A4 LANDSCAPE DOCUMENT */
          .intrego-paper {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;

            width: 277mm !important;
            max-width: none !important;

            min-height: 190mm !important;
            height: 190mm !important;

            margin: 0 !important;
            padding: 0 !important;

            background: white !important;
            box-shadow: none !important;
            overflow: hidden !important;
          }

          /* HEADER */
          .intrego-paper header {
            break-inside: avoid;
          }

          /* TABLE */
          .intrego-paper table {
            width: 100% !important;
            border-collapse: collapse !important;
            page-break-inside: avoid !important;
          }

          .intrego-paper tr {
            page-break-inside: avoid !important;
          }

          .intrego-paper th,
          .intrego-paper td {
            border: 1px solid #555 !important;
          }

          .intrego-paper td {
            height: 12mm !important;
          }

          /* LOGO */
          .intrego-paper img {
            max-width: 120px !important;
            print-color-adjust: exact !important;
          }

          /* REMOVE SHADOWS */
          .intrego-paper,
          .intrego-paper * {
            box-shadow: none !important;
          }

        }
      `}</style>

    </main>
  );
}
