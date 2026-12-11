"use client";

import React from "react";

const intregoData = {
  location: "Lokal ng Kadalagahan",
  district: "Distrito ng Rizal",
  title: "SUGUAN SA ENTREGO",
  date: "December 12, 2026",

  schedules: [
    {
      id: 1,
      time: "6:00 AM",
      names: [
        {
          id: 1,
          name: "Robert Marquez",
          callSign: "Rzl-15-4",
          role: "TL-2",
        },
        {
          id: 2,
          name: "Ronald Pama",
          callSign: "Rzl-15-41",
          role: "Parking",
        },
        {
          id: 3,
          name: "Federico Hernandez",
          callSign: "Rzl-15-3",
          role: "TL",
        },
      ],
    },
    {
      id: 2,
      time: "2:00 PM",
      names: [
        {
          id: 1,
          name: "Federico Hernandez",
          callSign: "Rzl-15-3",
          role: "TL",
        },
        {
          id: 2,
          name: "Robert Marquez",
          callSign: "Rzl-15-4",
          role: "Parking",
        },
      ],
    },
  ],

  signatures: [
    {
      id: 1,
      name: "JUSTINE JACOB RODRIGUEZ",
      position: "KALIHIM SCAN",
    },
    {
      id: 2,
      name: "FEDERICO HERNANDEZ",
      position: "PANGULO NG SCAN",
    },
    {
      id: 3,
      name: "BONNARD JOSE",
      position: "PD-TAGASUBAYBAY",
    },
    {
      id: 4,
      name: "RODOLFO DE GUZMAN",
      position: "DESTINADO NG LOKAL",
    },
  ],
};

export default function Intrego() {
  const handlePrint = () => {
    window.print();
  };

  const scheduleDate = new Date(
    `${intregoData.date} 12:00:00`
  );

  const day = scheduleDate.toLocaleDateString("fil-PH", {
    weekday: "long",
  });

  return (
    <main className="min-h-screen bg-gray-100 px-3 py-6 text-gray-900 md:px-8">

      {/* PRINT BUTTON */}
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

      {/* DYNAMIC SCHEDULE PAGES */}
      {intregoData.schedules.map((schedule) => (
        <section
          key={schedule.id}
          className="intrego-paper mx-auto mb-8 box-border min-h-[750px] w-full max-w-[1100px] bg-white p-5 shadow-lg md:p-8"
        >

          {/* HEADER */}
          <header className="relative flex min-h-[85px] items-center justify-center pb-3">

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

              <p className="mt-1 text-[10px] uppercase">
                {intregoData.title}
              </p>
            </div>

          </header>

          {/* SCHEDULE TABLE */}
          <div className="mt-3 w-full">

            <table className="w-full table-fixed border-collapse border border-gray-300 text-[10px]">

              <colgroup>
                <col className="w-[5%]" />
                <col className="w-[39%]" />
                <col className="w-[11%]" />
                <col className="w-[17%]" />
                <col className="w-[17%]" />
                <col className="w-[11%]" />
              </colgroup>

              <thead>

                {/* DATE / DAY / TIME */}
                <tr className="text-left font-semibold">

                  <td
                    colSpan={2}
                    className="border border-gray-300 px-2 py-1.5"
                  >
                    Petsa: {intregoData.date}
                  </td>

                  <td
                    colSpan={2}
                    className="border border-gray-300 px-2 py-1.5"
                  >
                    Araw: {day}
                  </td>

                  <td
                    colSpan={2}
                    className="border border-gray-300 px-2 py-1.5"
                  >
                    Oras: {schedule.time}
                  </td>

                </tr>

                {/* COLUMN HEADERS */}
                <tr className="bg-gray-50 text-center font-bold">

                  <th className="border border-gray-300 px-1 py-1.5">
                    Blg
                  </th>

                  <th className="border border-gray-300 px-2 py-1.5 text-left">
                    Pangalan
                  </th>

                  <th className="border border-gray-300 px-1 py-1.5">
                    Call-Sign
                  </th>

                  <th className="border border-gray-300 px-1 py-1.5">
                    Lagda Pagtanggap
                  </th>

                  <th className="border border-gray-300 px-1 py-1.5">
                    Lagda Pagtupad
                  </th>

                  <th className="border border-gray-300 px-1 py-1.5">
                    Gampanin
                  </th>

                </tr>
              </thead>

              {/* DYNAMIC TABLE BODY */}
              <tbody>
                {schedule.names.map((person, index) => (
                  <tr key={person.id} className="h-[38px]">

                    <td className="border border-gray-300 px-1 text-center">
                      {index + 1}
                    </td>

                    <td className="border border-gray-300 px-2">
                      {person.name}
                    </td>

                    <td className="border border-gray-300 px-1 text-center">
                      {person.callSign}
                    </td>

                    <td className="border border-gray-300"></td>

                    <td className="border border-gray-300"></td>

                    <td className="border border-gray-300 px-1 text-center">
                      {person.role}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/* SIGNATURE SECTION */}
          <section className="mt-10 w-full">

            <p className="mb-5 text-[11px] font-medium">
              Naghanda:
            </p>

            <div className="grid grid-cols-2 gap-x-10 gap-y-8 px-5">

              {intregoData.signatures.map((person) => (
                <div
                  key={person.id}
                  className="flex flex-col items-center text-center"
                >

                  {/* SIGNATURE SPACE */}
                  <div className="h-10 w-full max-w-[230px]" />

                  {/* NAME */}
                  <p className="text-[10px] font-bold uppercase">
                    {person.name}
                  </p>

                  {/* POSITION */}
                  <p className="mt-1 text-[10px] uppercase">
                    {person.position}
                  </p>

                </div>
              ))}

            </div>
          </section>

        </section>
      ))}

      {/* PRINT CSS */}
      <style jsx global>{`
        /*
          AUTO PAPER SIZE
          Susunod sa paper size na pinili sa print dialog.
          Fixed ang physical page margin.
        */
        @page {
          size: auto;
          margin: 10mm;
        }

        @media print {
          html,
          body {
            width: auto !important;
            min-width: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          /* HIDE EVERYTHING EXCEPT DOCUMENTS */
          body * {
            visibility: hidden !important;
          }

          .intrego-paper,
          .intrego-paper * {
            visibility: visible !important;
          }

          /* CONSISTENT DOCUMENT SPACING */
          .intrego-paper {
            position: relative !important;

            width: 100% !important;
            max-width: none !important;

            min-height: 0 !important;
            height: auto !important;

            box-sizing: border-box !important;

            /* Fixed physical internal padding */
            padding: 8mm !important;

            margin: 0 !important;

            background: white !important;
            box-shadow: none !important;

            overflow: visible !important;

            /* One schedule per printed page */
            break-after: page !important;
            page-break-after: always !important;
          }

          /* LAST DOCUMENT */
          .intrego-paper:last-of-type {
            break-after: auto !important;
            page-break-after: auto !important;
          }

          /* HEADER */
          .intrego-paper header {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          /* TABLE */
          .intrego-paper table {
            width: 100% !important;
            table-layout: fixed !important;
            border-collapse: collapse !important;
          }

          .intrego-paper thead {
            display: table-header-group !important;
          }

          .intrego-paper tr {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .intrego-paper th,
          .intrego-paper td {
            border: 1px solid #999 !important;
          }

          /* SIGNATURES */
          .intrego-paper section {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          /* LOGO */
          .intrego-paper img {
            max-width: 120px !important;
            height: auto !important;
            print-color-adjust: exact !important;
          }

          /* REMOVE SHADOWS */
          .intrego-paper,
          .intrego-paper * {
            box-shadow: none !important;
          }

          /* REMOVE SCREEN BACKGROUND AND OUTER SPACING */
          main {
            width: 100% !important;
            min-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }
        }
      `}</style>

    </main>
  );
}
