import { UserPlus, Pencil, Trash2, Info, ChevronRight } from "lucide-react";
import { Contact, getAvatarStyle, getInitials, getDepartmentName } from "../types";

interface Props {
  selectedContact: Contact | null;
  isTablet?: boolean;
  onAdd: () => void;
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
  onViewContact: (contact: Contact) => void;
}

export function ActionsTab({
  selectedContact,
  isTablet = false,
  onAdd,
  onEdit,
  onDelete,
  onViewContact,
}: Props) {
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
          Actions
        </h1>
        <p className="text-[12px] text-[rgba(255,255,255,0.65)] mt-0.5">Manage staff directory</p>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-5 flex flex-col gap-5">

        {/* ── Active contact context ───────────────────────────────── */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7a4a52] mb-2.5 px-1">
            Selected Contact
          </p>

          {selectedContact ? (
            <button
              onClick={() => onViewContact(selectedContact)}
              className="w-full flex items-center gap-3.5 bg-white border border-[rgba(184,33,58,0.15)] rounded-2xl p-3.5 shadow-sm text-left active:scale-[0.99] transition-transform"
            >
              {(() => {
                const avatar = getAvatarStyle(selectedContact.name);
                return (
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-[15px] font-bold flex-shrink-0"
                    style={{ background: avatar.bg, color: avatar.fg }}
                  >
                    {getInitials(selectedContact.name)}
                  </div>
                );
              })()}
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold text-[#1a0a0d] truncate">{selectedContact.name}</p>
                <p className="text-[12px] text-[#7a4a52] truncate mt-0.5">
                  {getDepartmentName(selectedContact.departmentId)}
                </p>
              </div>
              <span className="text-[11px] text-[#b8213a] font-semibold flex-shrink-0 flex items-center gap-0.5">
                View <ChevronRight size={12} />
              </span>
            </button>
          ) : (
            <div className="flex items-start gap-3 bg-white border border-[rgba(184,33,58,0.08)] rounded-2xl p-4 shadow-sm">
              <Info size={16} className="text-[#d4a0aa] flex-shrink-0 mt-0.5" />
              <p className="text-[13px] text-[#7a4a52] leading-relaxed">
                Select a staff member from the{" "}
                <strong className="text-[#1a0a0d]">Directory</strong> or{" "}
                <strong className="text-[#1a0a0d]">Search</strong> tab to enable Edit and Delete.
              </p>
            </div>
          )}
        </div>

        {/* ── Action buttons ───────────────────────────────────────── */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7a4a52] mb-2.5 px-1">
            Available Actions
          </p>
          <div className="flex flex-col gap-2.5">

            {/* Add */}
            <button
              onClick={onAdd}
              className="flex items-center gap-4 bg-[#b8213a] rounded-2xl px-4 py-4 text-left active:bg-[#96182f] transition-colors shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-[rgba(255,255,255,0.2)] flex items-center justify-center flex-shrink-0">
                <UserPlus size={19} className="text-white" />
              </div>
              <div className="flex-1">
                <p className="text-[15px] font-bold text-white">Add Contact</p>
                <p className="text-[12px] text-[rgba(255,255,255,0.7)] mt-0.5">Create a new staff member profile</p>
              </div>
              <ChevronRight size={16} className="text-[rgba(255,255,255,0.5)]" />
            </button>

            {/* Edit */}
            <button
              onClick={() => selectedContact && onEdit(selectedContact)}
              disabled={!selectedContact}
              className={`flex items-center gap-4 rounded-2xl px-4 py-4 text-left transition-colors shadow-sm ${
                selectedContact
                  ? "bg-white border border-[rgba(184,33,58,0.1)] active:bg-[#fdf0f2]"
                  : "bg-white border border-[rgba(184,33,58,0.06)] opacity-50 cursor-not-allowed"
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${selectedContact ? "bg-[#fdf0f2]" : "bg-[#f5f0f0]"}`}>
                <Pencil size={17} className={selectedContact ? "text-[#b8213a]" : "text-[#d4a0aa]"} />
              </div>
              <div className="flex-1">
                <p className={`text-[15px] font-bold ${selectedContact ? "text-[#1a0a0d]" : "text-[#7a4a52]"}`}>
                  Edit Contact
                </p>
                <p className="text-[12px] text-[#7a4a52] mt-0.5">
                  {selectedContact
                    ? `Update ${selectedContact.name.split(" ")[0]}'s profile`
                    : "Select a contact first"}
                </p>
              </div>
              {selectedContact && <ChevronRight size={16} className="text-[#d4a0aa]" />}
            </button>

            {/* Delete */}
            <button
              onClick={() => selectedContact && onDelete(selectedContact)}
              disabled={!selectedContact}
              className={`flex items-center gap-4 rounded-2xl px-4 py-4 text-left transition-colors shadow-sm ${
                selectedContact
                  ? "bg-white border border-[rgba(184,33,58,0.1)] active:bg-[#fff5f6]"
                  : "bg-white border border-[rgba(184,33,58,0.06)] opacity-50 cursor-not-allowed"
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${selectedContact ? "bg-[#fdf0f2]" : "bg-[#f5f0f0]"}`}>
                <Trash2 size={17} className={selectedContact ? "text-[#b8213a]" : "text-[#d4a0aa]"} />
              </div>
              <div className="flex-1">
                <p className={`text-[15px] font-bold ${selectedContact ? "text-[#1a0a0d]" : "text-[#7a4a52]"}`}>
                  Delete Contact
                </p>
                <p className="text-[12px] text-[#7a4a52] mt-0.5">
                  {selectedContact
                    ? `Remove ${selectedContact.name.split(" ")[0]} from the directory`
                    : "Select a contact first"}
                </p>
              </div>
              {selectedContact && <ChevronRight size={16} className="text-[#d4a0aa]" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
