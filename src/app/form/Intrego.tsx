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
      time: "8:00 AM",
      names: [
        { id: 1, name: "Robert Marquez", callSign: "Rzl-15-4", role: "Security Personel" },
        { id: 2, name: "Ronald Pama", callSign: "Rzl-15-41", role: "Security Personel" },
        { id: 3, name: "Federico Hernandez", callSign: "Rzl-15-3", role: "Security Personel" },
      ],
    },
    {
      id: 2,
      time: "11:00 AM",
      names: [
        { id: 1, name: "Robert Marquez", callSign: "Rzl-15-4", role: "Security Personel" },
        { id: 2, name: "Ronald Pama", callSign: "Rzl-15-41", role: "Security Personel" },
        { id: 3, name: "Federico Hernandez", callSign: "Rzl-15-3", role: "Security Personalel" },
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

  return (
    <div className="intrego-wrapper">
      <div className="print-controls">
        <button onClick={handlePrint} className="print-button">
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
          Print / Save PDF
        </button>
      </div>

      <main className="intrego-container">
        {intregoData.schedules.map((schedule, scheduleIndex) => (
          <section
            key={schedule.id}
            className={`intrego-paper ${
              scheduleIndex === intregoData.schedules.length - 1
                ? "last-page"
                : ""
            }`}
          >
            {/* HEADER */}
            <header className="intrego-header">
              <div className="intrego-logo">
                <img src="/images.png" alt="SCAN Logo" />
              </div>

              <div className="header-content">
                <h2>SCAN INTERNATIONAL</h2>
                <h3>{intregoData.district}</h3>
                <h3>{intregoData.location}</h3>
                <h3>{intregoData.title}</h3>
              </div>
            </header>

            {/* DATE AND SCHEDULE */}
            <div className="schedule-info">
              <div>
                <strong>Petsa:</strong> {intregoData.date}
              </div>
              <div>
                <strong>Oras:</strong> {schedule.time}
              </div>
            </div>

            {/* PERSONNEL TABLE */}
            <table className="intrego-table">
              <colgroup>
                <col style={{ width: "5%" }} />
                <col style={{ width: "39%" }} />
                <col style={{ width: "11%" }} />
                <col style={{ width: "17%" }} />
                <col style={{ width: "17%" }} />
                <col style={{ width: "11%" }} />
              </colgroup>

              <thead>
                <tr>
                  <th>Blg</th>
                  <th>Pangalan</th>
                  <th>Call-Sign</th>
                  <th>Lagda Pagtanggap</th>
                  <th>Lagda Pagtupad</th>
                  <th>Gampanin</th>
                </tr>
              </thead>

              <tbody>
                {schedule.names.map((person, index) => (
                  <tr key={person.id}>
                    <td className="text-center">{index + 1}</td>
                    <td>{person.name}</td>
                    <td className="text-center">{person.callSign}</td>
                    <td></td>
                    <td></td>
                    <td className="text-center">{person.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* SIGNATURES */}
            <div className="intrego-signatures">
              <p className="prepared-label">Naghanda:</p>

              <div className="signature-grid">
                {intregoData.signatures.map((signatory) => (
                  <div className="signature-item" key={signatory.id}>
                    <div className="signature-space"></div>
                    <div className="signature-name">
                      {signatory.name}
                    </div>
                    <div className="signature-position">
                      {signatory.position}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        .intrego-wrapper {
          width: 100%;
          min-height: 100vh;
          padding: 24px;
          background: #e5e7eb;
        }

        .print-controls {
          width: 100%;
          display: flex;
          justify-content: center;
          margin-bottom: 24px;
        }

        .print-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 11px 20px;
          border: none;
          border-radius: 7px;
          background: #166534;
          color: white;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .intrego-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
          width: 100%;
          margin: 0 auto;
        }

        .intrego-paper {
          position: relative;
          display: block;
          width: 297mm;
          min-height: 210mm;
          padding: 10mm;
          margin: 0 auto;
          background: white;
          color: #111;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
        }

        .intrego-header {
          position: relative;
          display: flex;
          width: 100%;
          min-height: 82px;
          align-items: center;
          justify-content: center;
          margin: 0 0 12px;
          padding: 0 125px 10px;
          border-bottom: 2px solid #222;
          text-align: center;
        }

        .intrego-logo {
          position: absolute;
          top: 0;
          left: 0;
          display: flex;
          align-items: center;
          justify-content: flex-start;
        }

        .intrego-logo img {
          display: block;
          width: 105px;
          height: auto;
          object-fit: contain;
        }

        .header-content {
          width: 100%;
          text-align: center;
          line-height: 1.25;
        }

        .header-content h2 {
          margin: 0 0 3px;
          font-size: 17px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .header-content p {
          margin: 1px 0;
          font-size: 11px;
          font-weight: 600;
        }

        .header-content h1 {
          margin: 5px 0 0;
          font-size: 19px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .schedule-info {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          margin: 0 0 10px;
          font-size: 12px;
        }

        .intrego-table {
          width: 100%;
          margin: 0;
          border-collapse: collapse;
          table-layout: fixed;
          font-size: 11px;
        }

        .intrego-table th,
        .intrego-table td {
          border: 1px solid #555;
          padding: 6px 5px;
          vertical-align: middle;
          overflow-wrap: break-word;
        }

        .intrego-table th {
          height: 38px;
          background: #f0f0f0;
          text-align: center;
          font-weight: 700;
        }

        .intrego-table td {
          height: 38px;
        }

        .text-center {
          text-align: center;
        }

        .intrego-signatures {
          width: 100%;
          margin-top: 22px;
          break-inside: avoid;
          page-break-inside: avoid;
        }

        .prepared-label {
          margin: 0 0 5px;
          font-size: 12px;
          font-weight: 700;
        }

        .signature-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 35px;
          row-gap: 12px;
          width: 100%;
        }

        .signature-item {
          min-width: 0;
          text-align: center;
          break-inside: avoid;
          page-break-inside: avoid;
        }

        .signature-space {
          height: 35px;
          width: 100%;
        }

        .signature-name {
          display: inline-block;
          min-width: 65%;
          padding: 3px 5px 2px;
          border-bottom: 1px solid #f1f1f1;
          font-size: 11px;
          font-weight: 700;
        }

        .signature-position {
          margin-top: 4px;
          font-size: 10px;
          font-weight: 600;
        }

        @page {
          size: A4 landscape;
          margin: 10mm;
        }

        @media print {
          html,
          body {
            display: block !important;
            width: auto !important;
            min-width: 0 !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            overflow: visible !important;
            print-color-adjust: exact !important;
            -webkit-print-color-adjust: exact !important;
          }

          body {
            position: static !important;
          }

          .intrego-wrapper {
            display: block !important;
            width: 100% !important;
            min-height: 0 !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }

          .print-controls {
            display: none !important;
          }

          .intrego-container {
            display: block !important;
            width: 100% !important;
            height: auto !important;
            min-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            gap: 0 !important;
          }

          .intrego-paper {
            position: relative !important;
            display: block !important;
            width: 100% !important;
            max-width: none !important;
            min-width: 0 !important;
            min-height: 0 !important;
            height: auto !important;
            margin: 0 !important;
            padding: 10mm !important;
            left: auto !important;
            top: auto !important;
            transform: none !important;
            box-shadow: none !important;
            background: white !important;
            overflow: visible !important;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .intrego-paper:not(:first-child) {
            break-before: page !important;
            page-break-before: always !important;
          }

          .intrego-paper:not(.last-page) {
            break-after: page !important;
            page-break-after: always !important;
          }

          .intrego-paper.last-page {
            break-after: auto !important;
            page-break-after: auto !important;
          }

          .intrego-header {
            position: relative !important;
            display: flex !important;
            width: 100% !important;
            min-height: 82px !important;
            margin: 0 0 12px !important;
            padding: 0 125px 10px !important;
            align-items: center !important;
            justify-content: center !important;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .intrego-logo {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .intrego-logo img {
            display: block !important;
            width: 105px !important;
            max-width: 105px !important;
            height: auto !important;
          }

          .schedule-info {
            display: flex !important;
            justify-content: space-between !important;
            margin: 0 0 10px !important;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .intrego-table {
            width: 100% !important;
            margin: 0 !important;
            border-collapse: collapse !important;
            table-layout: fixed !important;
          }

          .intrego-table thead {
            display: table-header-group;
          }

          .intrego-table tr {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }

          .intrego-table th,
          .intrego-table td {
            border: 1px solid #555 !important;
          }

          .intrego-signatures,
          .signature-item {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
        }
      `}</style>
    </div>
  );
                  }
