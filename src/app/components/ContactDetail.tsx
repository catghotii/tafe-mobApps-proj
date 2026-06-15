import { ArrowLeft, Phone, Building2, MapPin, Pencil, Trash2 } from "lucide-react";
import { Contact, getAvatarStyle, getInitials, getDepartmentName } from "../types";

interface Props {
  contact: Contact;
  isTablet: boolean;
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
  onBack?: () => void;
}

export function ContactDetail({ contact, isTablet, onEdit, onDelete, onBack }: Props) {
  const avatar = getAvatarStyle(contact.name);

  const addressLines = [
    contact.street,
    `${contact.city} ${contact.state} ${contact.zip}`,
    contact.country,
  ].filter(Boolean);

  return (
    <div className={`flex flex-col h-full bg-[#f8f5f5] ${!isTablet ? "overflow-y-auto scrollbar-hide" : ""}`}>
      {/* Header */}
      <div className={`bg-[#b8213a] flex-shrink-0 ${isTablet ? "px-6 pt-6 pb-7" : "px-5 pt-12 pb-7"}`}>
        {!isTablet && onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[rgba(255,255,255,0.75)] text-[13px] mb-4 active:opacity-70 transition-opacity"
          >
            <ArrowLeft size={16} />
            Directory
          </button>
        )}

        {isTablet && (
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[rgba(255,255,255,0.6)] uppercase mb-4">
            Staff Profile
          </p>
        )}

        <div className="flex flex-col items-center text-center gap-2">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-[28px] font-bold border-4 border-[rgba(255,255,255,0.25)]"
            style={{ background: avatar.bg, color: avatar.fg }}
          >
            {getInitials(contact.name)}
          </div>
          <div>
            <h2 className="text-[22px] font-bold text-white tracking-tight">{contact.name}</h2>
            <p className="text-[14px] text-[rgba(255,255,255,0.7)] mt-0.5">
              {getDepartmentName(contact.departmentId)}
            </p>
          </div>
          {/* Action buttons */}
          <div className="flex gap-2.5 mt-1">
            <button
              onClick={() => onEdit(contact)}
              className="flex items-center gap-2 bg-white text-[#b8213a] text-[13px] font-bold px-4 py-2 rounded-full active:bg-[#fdf0f2] transition-colors"
            >
              <Pencil size={13} strokeWidth={2.5} />
              Edit
            </button>
            <button
              onClick={() => onDelete(contact)}
              className="flex items-center gap-2 bg-[rgba(255,255,255,0.15)] text-white text-[13px] font-bold px-4 py-2 rounded-full active:bg-[rgba(255,255,255,0.25)] transition-colors"
            >
              <Trash2 size={13} strokeWidth={2} />
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className={`flex flex-col gap-4 p-4 ${isTablet ? "overflow-y-auto scrollbar-hide flex-1" : ""}`}>
        <div className="bg-white rounded-2xl border border-[rgba(184,33,58,0.08)] overflow-hidden shadow-sm">
          {/* Phone */}
          <div className="flex items-center gap-4 px-4 py-3.5 border-b border-[rgba(184,33,58,0.07)]">
            <div className="w-9 h-9 rounded-xl bg-[#fdf0f2] flex items-center justify-center flex-shrink-0">
              <Phone size={15} className="text-[#b8213a]" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#7a4a52]">Phone</p>
              <p className="text-[15px] font-semibold text-[#1a0a0d]">{contact.phone}</p>
            </div>
          </div>

          {/* Department */}
          <div className="flex items-center gap-4 px-4 py-3.5 border-b border-[rgba(184,33,58,0.07)]">
            <div className="w-9 h-9 rounded-xl bg-[#fdf0f2] flex items-center justify-center flex-shrink-0">
              <Building2 size={15} className="text-[#b8213a]" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#7a4a52]">Department</p>
              <p className="text-[15px] font-semibold text-[#1a0a0d]">{getDepartmentName(contact.departmentId)}</p>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-start gap-4 px-4 py-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#fdf0f2] flex items-center justify-center flex-shrink-0 mt-0.5">
              <MapPin size={15} className="text-[#b8213a]" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#7a4a52] mb-1">Address</p>
              {addressLines.map((line, i) => (
                <p key={i} className="text-[14px] font-medium text-[#1a0a0d] leading-snug">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Contact ID badge */}
        <div className="flex items-center justify-center">
          <span className="text-[11px] font-semibold text-[#d4a0aa] bg-white border border-[rgba(184,33,58,0.1)] px-3 py-1 rounded-full">
            ID #{contact.id}
          </span>
        </div>
      </div>
    </div>
  );
}
