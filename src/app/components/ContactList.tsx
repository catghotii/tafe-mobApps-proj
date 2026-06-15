import { useState } from "react";
import { Search, Plus, X, Users } from "lucide-react";
import { Contact, DEPARTMENTS, getAvatarStyle, getInitials, getDepartmentName } from "../types";

interface Props {
  contacts: Contact[];
  selectedId?: number | null;
  isTablet: boolean;
  onSelect: (contact: Contact) => void;
  onAdd: () => void;
}

export function ContactList({ contacts, selectedId, isTablet, onSelect, onAdd }: Props) {
  const [query, setQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState<number | null>(null);

  const filtered = contacts
    .filter((c) => {
      const q = query.toLowerCase();
      const matchQuery =
        q === "" ||
        c.name.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        getDepartmentName(c.departmentId).toLowerCase().includes(q);
      const matchDept = deptFilter === null || c.departmentId === deptFilter;
      return matchQuery && matchDept;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="flex flex-col h-full bg-[#f8f5f5]">
      {/* Header */}
      <div className={`bg-[#b8213a] flex-shrink-0 ${isTablet ? "px-5 pt-6 pb-4" : "px-5 pt-12 pb-4"}`}>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[11px] font-semibold tracking-[0.15em] text-[rgba(255,255,255,0.6)] uppercase">
            Red Opal Innovations
          </span>
          {isTablet && (
            <button
              onClick={onAdd}
              className="flex items-center gap-1.5 bg-white text-[#b8213a] text-[13px] font-bold px-3.5 py-1.5 rounded-full active:bg-[#fdf0f2] transition-colors"
            >
              <Plus size={15} strokeWidth={2.5} />
              Add
            </button>
          )}
        </div>
        <h1 className={`font-bold text-white tracking-tight ${isTablet ? "text-[22px]" : "text-[22px]"}`}>
          Staff Directory
        </h1>
        <p className="text-[13px] text-[rgba(255,255,255,0.65)] mt-0.5">
          {contacts.length} {contacts.length === 1 ? "contact" : "contacts"}
        </p>

        {/* Search */}
        <div className="relative mt-3">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7a4a52]" />
          <input
            type="text"
            placeholder="Search name, phone, department…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white rounded-xl pl-9 pr-8 py-2.5 text-[14px] text-[#1a0a0d] placeholder-[#d4a0aa] outline-none border border-[rgba(184,33,58,0.15)] focus:border-[rgba(184,33,58,0.45)] transition-colors"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X size={14} className="text-[#7a4a52]" />
            </button>
          )}
        </div>
      </div>

      {/* Department filter chips */}
      <div className="flex-shrink-0 px-4 py-2.5 overflow-x-auto scrollbar-hide flex gap-2 bg-white border-b border-[rgba(184,33,58,0.08)]">
        <button
          onClick={() => setDeptFilter(null)}
          className={`flex-shrink-0 text-[11px] font-semibold px-3 py-1 rounded-full transition-colors ${
            deptFilter === null ? "bg-[#b8213a] text-white" : "bg-[#fdf0f2] text-[#7a4a52]"
          }`}
        >
          All
        </button>
        {DEPARTMENTS.map((d) => (
          <button
            key={d.id}
            onClick={() => setDeptFilter(deptFilter === d.id ? null : d.id)}
            className={`flex-shrink-0 text-[11px] font-semibold px-3 py-1 rounded-full transition-colors ${
              deptFilter === d.id ? "bg-[#b8213a] text-white" : "bg-[#fdf0f2] text-[#7a4a52]"
            }`}
          >
            {d.id === 1 ? "ICT" : d.name}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
            <div className="w-14 h-14 rounded-full bg-[#fdf0f2] flex items-center justify-center">
              <Users size={24} className="text-[#d4a0aa]" />
            </div>
            <div>
              <p className="text-[14px] font-semibold text-[#1a0a0d]">No contacts found</p>
              <p className="text-[12px] text-[#7a4a52] mt-0.5">Try a different name or filter</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {filtered.map((contact) => {
              const avatar = getAvatarStyle(contact.name);
              const active = selectedId === contact.id;
              return (
                <button
                  key={contact.id}
                  onClick={() => onSelect(contact)}
                  className={`flex items-center gap-3 rounded-2xl p-3 border transition-all text-left w-full active:scale-[0.99] ${
                    active
                      ? "bg-[#fdf0f2] border-[#b8213a] ring-1 ring-[rgba(184,33,58,0.25)]"
                      : "bg-white border-[rgba(184,33,58,0.08)] shadow-sm"
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 text-[15px] font-bold"
                    style={{ background: avatar.bg, color: avatar.fg }}
                  >
                    {getInitials(contact.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-[14px] font-semibold truncate ${active ? "text-[#b8213a]" : "text-[#1a0a0d]"}`}>
                      {contact.name}
                    </p>
                    <p className="text-[12px] text-[#7a4a52] truncate mt-0.5">
                      {getDepartmentName(contact.departmentId)}
                    </p>
                    <p className="text-[11px] text-[#d4a0aa] mt-0.5">{contact.phone}</p>
                  </div>
                  {active && (
                    <div className="w-2 h-2 rounded-full bg-[#b8213a] flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Mobile FAB */}
      {!isTablet && (
        <button
          onClick={onAdd}
          className="absolute bottom-20 right-5 w-14 h-14 rounded-full bg-[#b8213a] shadow-lg flex items-center justify-center active:bg-[#96182f] transition-colors z-10"
          style={{ boxShadow: "0 8px 24px rgba(184,33,58,0.45)" }}
        >
          <Plus size={24} className="text-white" strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
