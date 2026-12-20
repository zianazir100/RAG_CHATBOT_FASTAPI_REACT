import { Plus, FileText } from "lucide-react";

// FAKE data for now. In step 3 this comes from Redux.
const fakeDocs = [
  { sessionId: "1", filename: "medical_report.pdf" },
  { sessionId: "2", filename: "B1_Abschlusspruefung_Deutsch.pdf" },
  { sessionId: "3", filename: "rental_contract_2026.pdf", expired: true },
];
const activeId = "1";

export default function Sidebar() {
  return (
    <aside className="bg-white rounded-3xl p-5 flex flex-col overflow-hidden">
      <h1 className="text-2xl tracking-[0.2em] mb-6">DOC CHAT</h1>

      <button className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white rounded-full py-3 font-medium transition">
        <Plus size={18} /> New chat
      </button>

      <p className="mt-6 mb-2 text-xs text-gray-500">Your documents</p>

      {/* flex-1 + overflow-y-auto = takes remaining height and scrolls */}
      <ul className="flex-1 overflow-y-auto -mx-2">
        {fakeDocs.map((doc) => (
          <DocumentItem key={doc.sessionId} doc={doc} active={doc.sessionId === activeId} />
        ))}
      </ul>
    </aside>
  );
}

function DocumentItem({ doc, active }) {
  return (
    <li
      className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm cursor-pointer
        ${active ? "bg-violet-50 text-violet-700" : "text-gray-700 hover:bg-gray-50"}
        ${doc.expired ? "opacity-50" : ""}`}
    >
      <FileText size={16} className="shrink-0" />
      <span className="truncate">{doc.filename}</span>
      {doc.expired && <span className="ml-auto text-xs shrink-0">Expired</span>}
    </li>
  );
}