import { Sun, Volume2, VolumeX, Type, Play } from "lucide-react";
import { playClick, playSuccess, playDelete, playError } from "../sounds";

export type TextSize = "sm" | "md" | "lg" | "xl";

export interface AppSettings {
  textSize: TextSize;
  brightness: number; // 30–100
  soundEnabled: boolean;
}

export const DEFAULT_SETTINGS: AppSettings = {
  textSize: "md",
  brightness: 100,
  soundEnabled: true,
};

export const TEXT_SIZE_PX: Record<TextSize, string> = {
  sm: "13px",
  md: "16px",
  lg: "19px",
  xl: "22px",
};

const TEXT_SIZE_OPTIONS: { id: TextSize; label: string; sample: string }[] = [
  { id: "sm", label: "Small", sample: "A" },
  { id: "md", label: "Medium", sample: "A" },
  { id: "lg", label: "Large", sample: "A" },
  { id: "xl", label: "X-Large", sample: "A" },
];

const TEXT_SAMPLE_SIZE: Record<TextSize, string> = {
  sm: "14px",
  md: "18px",
  lg: "22px",
  xl: "28px",
};

// ─── Toggle switch ────────────────────────────────────────────────────────────

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative w-12 h-6 rounded-full transition-colors flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8213a] focus-visible:ring-offset-2 ${
        checked ? "bg-[#b8213a]" : "bg-[#d4a0aa]"
      }`}
    >
      <span
        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? "translate-x-[26px]" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

// ─── Section wrapper ──────────────────────────────────────────────────────────

function Section({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2.5 px-1">
        <Icon size={13} className="text-[#b8213a]" />
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7a4a52]">{title}</p>
      </div>
      <div className="bg-white rounded-2xl border border-[rgba(184,33,58,0.08)] shadow-sm overflow-hidden">
        {children}
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

interface Props {
  settings: AppSettings;
  isTablet?: boolean;
  onChange: (next: AppSettings) => void;
}

export function SettingsTab({ settings, isTablet = false, onChange }: Props) {
  const update = (patch: Partial<AppSettings>) => onChange({ ...settings, ...patch });

  const brightnessLabel =
    settings.brightness >= 90
      ? "Full brightness"
      : settings.brightness >= 70
      ? "Reduced brightness"
      : settings.brightness >= 50
      ? "Dim"
      : "Very dim";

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
          Accessibility
        </h1>
        <p className="text-[12px] text-[rgba(255,255,255,0.65)] mt-0.5">
          Customise how the app looks and sounds
        </p>
      </div>

      {/* Settings sections */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-5 flex flex-col gap-5">

        {/* ── Text Size ──────────────────────────────────────────────── */}
        <Section title="Text Size" icon={Type}>
          <div className="p-4 flex flex-col gap-4">
            {/* Size selector chips */}
            <div className="flex gap-2">
              {TEXT_SIZE_OPTIONS.map(({ id, label, sample }) => {
                const active = settings.textSize === id;
                return (
                  <button
                    key={id}
                    onClick={() => update({ textSize: id })}
                    aria-label={`Text size: ${label}`}
                    aria-pressed={active}
                    className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-colors ${
                      active
                        ? "bg-[#fdf0f2] border-[#b8213a]"
                        : "bg-[#f8f5f5] border-[rgba(184,33,58,0.1)] active:bg-[#fdf0f2]"
                    }`}
                  >
                    <span
                      className={`font-bold leading-none ${active ? "text-[#b8213a]" : "text-[#7a4a52]"}`}
                      style={{ fontSize: TEXT_SAMPLE_SIZE[id] }}
                      aria-hidden="true"
                    >
                      {sample}
                    </span>
                    <span className={`text-[10px] font-semibold ${active ? "text-[#b8213a]" : "text-[#7a4a52]"}`}>
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live preview */}
            <div
              className="bg-[#fdf0f2] rounded-xl px-4 py-3 border border-[rgba(184,33,58,0.1)]"
              aria-live="polite"
              aria-label="Text size preview"
            >
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#d4a0aa] mb-1.5">Preview</p>
              <p className="font-semibold text-[#1a0a0d] leading-snug" style={{ fontSize: TEXT_SIZE_PX[settings.textSize] }}>
                Staff Directory — Red Opal Innovations
              </p>
              <p className="text-[#7a4a52] mt-0.5" style={{ fontSize: `calc(${TEXT_SIZE_PX[settings.textSize]} * 0.85)` }}>
                Information Communications Technology
              </p>
            </div>
          </div>
        </Section>

        {/* ── Brightness ─────────────────────────────────────────────── */}
        <Section title="Brightness" icon={Sun}>
          <div className="px-4 py-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-[#1a0a0d]">{brightnessLabel}</span>
              <span className="text-[13px] font-bold text-[#b8213a]">{settings.brightness}%</span>
            </div>

            {/* Slider */}
            <div className="relative flex items-center gap-3">
              <Sun size={13} className="text-[#d4a0aa] flex-shrink-0" />
              <div className="flex-1 relative">
                <input
                  type="range"
                  min={30}
                  max={100}
                  step={5}
                  value={settings.brightness}
                  onChange={(e) => update({ brightness: Number(e.target.value) })}
                  aria-label={`Brightness: ${settings.brightness}%`}
                  aria-valuemin={30}
                  aria-valuemax={100}
                  aria-valuenow={settings.brightness}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #b8213a ${((settings.brightness - 30) / 70) * 100}%, #f0e8ea ${((settings.brightness - 30) / 70) * 100}%)`,
                  }}
                />
              </div>
              <Sun size={18} className="text-[#b8213a] flex-shrink-0" />
            </div>

            <p className="text-[11px] text-[#7a4a52]">
              Adjusts the overall screen brightness. Lower values reduce eye strain in dark environments.
            </p>
          </div>
        </Section>

        {/* ── Sound Effects ───────────────────────────────────────────── */}
        <Section title="Sound Effects" icon={settings.soundEnabled ? Volume2 : VolumeX}>
          <div className="px-4 py-4 flex flex-col gap-3">
            {/* Toggle row */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex-1">
                <p className="text-[14px] font-semibold text-[#1a0a0d]">Audio Feedback</p>
                <p className="text-[12px] text-[#7a4a52] mt-0.5">
                  Play sounds for actions like saving, deleting, and errors
                </p>
              </div>
              <Toggle
                checked={settings.soundEnabled}
                onChange={(v) => update({ soundEnabled: v })}
                label="Toggle sound effects"
              />
            </div>

            {/* Sound test buttons */}
            {settings.soundEnabled && (
              <div className="border-t border-[rgba(184,33,58,0.08)] pt-3">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#7a4a52] mb-2.5">
                  Preview Sounds
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Confirm", fn: playSuccess, color: "bg-[#fdf0f2] text-[#b8213a]" },
                    { label: "Delete", fn: playDelete, color: "bg-[#fdf0f2] text-[#b8213a]" },
                    { label: "Click", fn: playClick, color: "bg-[#fdf0f2] text-[#b8213a]" },
                    { label: "Error", fn: playError, color: "bg-[#fdf0f2] text-[#b8213a]" },
                  ].map(({ label, fn, color }) => (
                    <button
                      key={label}
                      onClick={fn}
                      aria-label={`Preview ${label} sound`}
                      className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-[12px] font-semibold ${color} border border-[rgba(184,33,58,0.15)] active:opacity-70 transition-opacity`}
                    >
                      <Play size={11} strokeWidth={2.5} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Section>

        {/* ── WCAG note ───────────────────────────────────────────────── */}
        <div className="bg-white border border-[rgba(184,33,58,0.08)] rounded-2xl px-4 py-3 shadow-sm mb-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#7a4a52] mb-1">Accessibility</p>
          <p className="text-[12px] text-[#7a4a52] leading-relaxed">
            Text size and contrast settings assist users with visual impairments. Sound effects provide non-visual feedback for screen reader users and those with low vision. Settings are saved automatically.
          </p>
        </div>
      </div>

      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 20px; height: 20px;
          border-radius: 50%;
          background: #b8213a;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 1px 4px rgba(184,33,58,0.4);
        }
        input[type="range"]::-moz-range-thumb {
          width: 20px; height: 20px;
          border-radius: 50%;
          background: #b8213a;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 1px 4px rgba(184,33,58,0.4);
        }
      `}</style>
    </div>
  );
}
