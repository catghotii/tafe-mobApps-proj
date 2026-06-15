import { AlertTriangle } from "lucide-react";

interface Props {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  title,
  message,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-5"
      style={{ background: "rgba(26,10,13,0.55)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 flex flex-col gap-5"
        style={{ animation: "dialogIn 0.18s ease-out" }}
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#fdf0f2] flex items-center justify-center">
            <AlertTriangle size={26} className="text-[#b8213a]" />
          </div>
          <div>
            <h2 className="text-[18px] font-bold text-[#1a0a0d] tracking-tight">{title}</h2>
            <p className="text-[14px] text-[#7a4a52] mt-1.5 leading-relaxed">{message}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3.5 rounded-2xl border border-[rgba(184,33,58,0.2)] text-[#7a4a52] font-semibold text-[15px] active:bg-[#fdf0f2] transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3.5 rounded-2xl bg-[#b8213a] text-white font-semibold text-[15px] active:bg-[#96182f] transition-colors"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
      <style>{`
        @keyframes dialogIn {
          from { opacity: 0; transform: scale(0.92) translateY(8px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
