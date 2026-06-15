import { useState } from "react";
import { Search, X, ChevronRight } from "lucide-react";
import { Contact, DEPARTMENTS, getAvatarStyle, getInitials, getDepartmentName } from "../types";

interface Props {
  contacts: Contact[];
  isTablet?: boolean;
  onSelect: (contact: Contact) => void;
}

export function SearchTab({ contacts, isTablet = false, onSelect }: Props) {
  const [query, setQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState<number | null>(null);

  const hasFilter = query.trim() !== "" || deptFilter !== null;

  const results = contacts
    .filter((c) => {
      const q = query.toLowerCase().trim();
      const matchQuery =
        q === "" ||
        c.name.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        getDepartmentName(c.departmentId).toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q);
      const matchDept = deptFilter === null || c.departmentId === deptFilter;
      return matchQuery && matchDept;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  const clearAll = () => {
    setQuery("");
    setDeptFilter(null);
  };

  return (
    <div className="flex flex-col h-full bg-[#f8f5f5]">
      {/* Header */}
      <div className={`bg-[#b8213a] flex-shrink-0 ${isTablet ? "px-5 pt-5 pb-4" : "px-5 pt-12 pb-4"}`}>
        {!isTablet && (
          <span className="text-[11px] font-semibold tracking-[0.15em] text-[rgba(255,255,255,0.6)] uppercase">
            Red Opal Innovations
          </span>
        )}
        <h1 className={`font-bold text-white tracking-tight ${isTablet ? "text-[18px]" : "text-[22px] mt-0.5"}`}>
          Search
        </h1>

        {/* Search input */}
        <div className="relative mt-2.5">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7a4a52]" />
          <input
            type="text"
            placeholder="Name, phone, department, city…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            className="w-full bg-white rounded-xl pl-10 pr-9 py-2.5 text-[14px] text-[#1a0a0d] placeholder-[#d4a0aa] outline-none border border-[rgba(184,33,58,0.12)] focus:border-[rgba(184,33,58,0.5)] transition-colors"
          />
          {query && (
            <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5">
              <X size={14} className="text-[#7a4a52]" />
            </button>
          )}
        </div>
      </div>

      {/* Department filter chips */}
      <div className="flex-shrink-0 bg-white border-b border-[rgba(184,33,58,0.08)]">
        <div className="px-4 py-2.5 overflow-x-auto scrollbar-hide flex gap-2">
          <button
            onClick={() => setDeptFilter(null)}
            className={`flex-shrink-0 text-[11px] font-semibold px-3 py-1 rounded-full transition-colors ${
              deptFilter === null ? "bg-[#b8213a] text-white" : "bg-[#fdf0f2] text-[#7a4a52] active:bg-[#f0e8ea]"
            }`}
          >
            All
          </button>
          {DEPARTMENTS.map((d) => (
            <button
              key={d.id}
              onClick={() => setDeptFilter(deptFilter === d.id ? null : d.id)}
              className={`flex-shrink-0 text-[11px] font-semibold px-3 py-1 rounded-full transition-colors whitespace-nowrap ${
                deptFilter === d.id ? "bg-[#b8213a] text-white" : "bg-[#fdf0f2] text-[#7a4a52] active:bg-[#f0e8ea]"
              }`}
            >
              {d.id === 1 ? "ICT" : d.name}
            </button>
          ))}
        </div>

        {hasFilter && (
          <div className="px-4 pb-2 flex items-center justify-between">
            <p className="text-[12px] text-[#7a4a52]">
              {results.length} {results.length === 1 ? "result" : "results"}
              {deptFilter !== null && (
                <span className="font-semibold text-[#b8213a]"> in {getDepartmentName(deptFilter)}</span>
              )}
            </p>
            <button onClick={clearAll} className="text-[12px] font-semibold text-[#b8213a] active:opacity-60">
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-3">
        {!hasFilter ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
            <div className="w-14 h-14 rounded-full bg-[#fdf0f2] flex items-center justify-center">
              <Search size={22} className="text-[#d4a0aa]" />
            </div>
            <div>
              <p className="text-[14px] font-semibold text-[#1a0a0d]">Find a staff member</p>
              <p className="text-[12px] text-[#7a4a52] mt-0.5">Type a name, phone number, or city above</p>
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
            <div className="w-14 h-14 rounded-full bg-[#fdf0f2] flex items-center justify-center">
              <X size={22} className="text-[#d4a0aa]" />
            </div>
            <div>
              <p className="text-[14px] font-semibold text-[#1a0a0d]">No results found</p>
              <p className="text-[12px] text-[#7a4a52] mt-0.5">
                Try different keywords or clear the department filter
              </p>
            </div>
            <button
              onClick={clearAll}
              className="text-[13px] font-semibold text-[#b8213a] bg-[#fdf0f2] px-4 py-2 rounded-full active:bg-[#f0e8ea] transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {results.map((contact) => {
              const avatar = getAvatarStyle(contact.name);
              return (
                <button
                  key={contact.id}
                  onClick={() => onSelect(contact)}
                  className="flex items-center gap-3 bg-white rounded-2xl px-3.5 py-3 border border-[rgba(184,33,58,0.08)] shadow-sm text-left w-full active:scale-[0.99] transition-transform"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-bold flex-shrink-0"
                    style={{ background: avatar.bg, color: avatar.fg }}
                  >
                    {getInitials(contact.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-semibold text-[#1a0a0d] truncate">{contact.name}</p>
                    <p className="text-[12px] text-[#7a4a52] truncate mt-0.5">
                      {getDepartmentName(contact.departmentId)}
                    </p>
                    <p className="text-[11px] text-[#d4a0aa] mt-0.5">{contact.phone}</p>
                  </div>
                  <ChevronRight size={15} className="text-[#d4a0aa] flex-shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
