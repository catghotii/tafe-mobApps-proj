import { Contact, getAvatarStyle, getInitials, getDepartmentName } from "../types";
import { ChevronRight } from "lucide-react";

interface Props {
  contacts: Contact[];
  isTablet?: boolean;
  onSelect: (contact: Contact) => void;
}

export function HomeTab({ contacts, isTablet = false, onSelect }: Props) {
  const sorted = [...contacts].sort((a, b) => a.name.localeCompare(b.name));

  const groups: Record<string, Contact[]> = {};
  for (const c of sorted) {
    const letter = c.name[0].toUpperCase();
    if (!groups[letter]) groups[letter] = [];
    groups[letter].push(c);
  }
  const letters = Object.keys(groups).sort();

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
          Directory
        </h1>
        <p className="text-[12px] text-[rgba(255,255,255,0.65)] mt-0.5">
          {contacts.length} {contacts.length === 1 ? "staff member" : "staff members"}
        </p>
      </div>

      {/* Alphabetical list */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-4">
        {contacts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-2 px-8">
            <p className="text-[15px] font-semibold text-[#1a0a0d]">No staff members yet</p>
            <p className="text-[13px] text-[#7a4a52]">Use the Actions tab to add your first contact.</p>
          </div>
        ) : (
          letters.map((letter) => (
            <div key={letter}>
              <div className="px-4 py-2 bg-[#f8f5f5] sticky top-0 z-10">
                <div className="flex items-center gap-3">
                  <span className="text-[13px] font-bold text-[#b8213a] w-5 tracking-tight">{letter}</span>
                  <div className="flex-1 h-px bg-[rgba(184,33,58,0.12)]" />
                </div>
              </div>
              <div className="px-4 flex flex-col gap-2 mb-1">
                {groups[letter].map((contact) => {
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
                      </div>
                      <ChevronRight size={15} className="text-[#d4a0aa] flex-shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
