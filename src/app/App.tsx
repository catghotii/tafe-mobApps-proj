import { useState, useEffect } from "react";
import { Toaster, toast } from "sonner";
import { Users, Search, SlidersHorizontal, Settings } from "lucide-react";

import { ContactDetail } from "./components/ContactDetail";
import { ContactForm } from "./components/ContactForm";
import { ConfirmDialog } from "./components/ConfirmDialog";
import { HomeTab } from "./components/HomeTab";
import { SearchTab } from "./components/SearchTab";
import { ActionsTab } from "./components/ActionsTab";
import { SettingsTab, AppSettings, DEFAULT_SETTINGS, TEXT_SIZE_PX } from "./components/SettingsTab";
import { Contact, INITIAL_CONTACTS } from "./types";
import { playSuccess, playDelete, playClick } from "./sounds";

// ─── Viewport hook ────────────────────────────────────────────────────────────

function useViewport() {
  const [vp, setVp] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));
  useEffect(() => {
    const handler = () => setVp({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return { ...vp, isTablet: vp.width >= 768 };
}

// ─── Settings persistence ─────────────────────────────────────────────────────

const SETTINGS_KEY = "roi-a11y-settings";

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return DEFAULT_SETTINGS;
}

function saveSettings(s: AppSettings) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch { /* ignore */ }
}

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab = "home" | "search" | "actions" | "settings";
type TabletPanel = "empty" | "detail" | "form";

// ─── Shared nav items ─────────────────────────────────────────────────────────

const NAV_ITEMS: { id: Tab; label: string; Icon: typeof Users }[] = [
  { id: "home",     label: "Directory", Icon: Users },
  { id: "search",   label: "Search",    Icon: Search },
  { id: "actions",  label: "Actions",   Icon: SlidersHorizontal },
  { id: "settings", label: "Settings",  Icon: Settings },
];

const SIDE_NAV_LABELS: Record<Tab, string> = {
  home: "Dir.",
  search: "Search",
  actions: "Act.",
  settings: "Set.",
};

// ─── Mobile bottom nav ────────────────────────────────────────────────────────

function BottomNav({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <div className="flex-shrink-0 bg-white border-t border-[rgba(184,33,58,0.1)]" role="navigation" aria-label="Main navigation">
      <div className="flex items-stretch">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              className="flex-1 flex flex-col items-center justify-center gap-1 py-3 active:opacity-70 transition-opacity"
            >
              <div className={`p-1.5 rounded-xl transition-colors ${isActive ? "bg-[#fdf0f2]" : ""}`}>
                <Icon size={20} className={`transition-colors ${isActive ? "text-[#b8213a]" : "text-[#d4a0aa]"}`} strokeWidth={isActive ? 2.5 : 1.5} />
              </div>
              <span className={`text-[9px] font-semibold tracking-wide transition-colors ${isActive ? "text-[#b8213a]" : "text-[#d4a0aa]"}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Tablet side nav ──────────────────────────────────────────────────────────

function SideNav({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav
      className="w-[70px] bg-[#1a0a0d] flex flex-col items-center py-5 gap-1 flex-shrink-0"
      aria-label="Main navigation"
    >
      {/* Logo */}
      <div
        className="w-10 h-10 rounded-xl bg-[#b8213a] flex items-center justify-center mb-5 flex-shrink-0"
        aria-hidden="true"
      >
        <span className="text-white font-black text-[17px] tracking-tight">R</span>
      </div>

      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            title={label}
            aria-label={label}
            aria-current={isActive ? "page" : undefined}
            className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors ${
              isActive ? "bg-[#b8213a]" : "hover:bg-[rgba(255,255,255,0.08)] active:bg-[rgba(255,255,255,0.14)]"
            }`}
          >
            <Icon size={19} className="text-white" strokeWidth={isActive ? 2.5 : 1.5} />
            <span className="text-[9px] font-semibold text-[rgba(255,255,255,0.65)] tracking-wide leading-none mt-0.5">
              {SIDE_NAV_LABELS[id]}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

// ─── Tablet empty state ───────────────────────────────────────────────────────

function TabletEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-8" role="status">
      <div className="w-20 h-20 rounded-full bg-[#fdf0f2] flex items-center justify-center" aria-hidden="true">
        <Users size={32} className="text-[#d4a0aa]" />
      </div>
      <div>
        <p className="text-[17px] font-semibold text-[#1a0a0d] tracking-tight">Select a staff member</p>
        <p className="text-[13px] text-[#7a4a52] mt-1 leading-relaxed max-w-xs mx-auto">
          Choose a contact from the list to view their profile, or tap{" "}
          <strong className="text-[#b8213a]">Add</strong> to create a new entry.
        </p>
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────

export default function App() {
  const { isTablet } = useViewport();

  // ── Accessibility settings ─────────────────────────────────────────────────
  const [settings, setSettings] = useState<AppSettings>(loadSettings);

  const updateSettings = (next: AppSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  // Helper: play a sound only when sound effects are enabled
  const sfx = {
    success: () => { if (settings.soundEnabled) playSuccess(); },
    delete:  () => { if (settings.soundEnabled) playDelete(); },
    click:   () => { if (settings.soundEnabled) playClick(); },
  };

  // CSS applied to the outermost wrapper — drives font size + brightness
  const a11yStyle: React.CSSProperties = {
    "--font-size": TEXT_SIZE_PX[settings.textSize],
    filter: `brightness(${settings.brightness / 100})`,
    fontFamily: '"DM Sans", system-ui, sans-serif',
  } as React.CSSProperties;

  // ── Contacts ───────────────────────────────────────────────────────────────
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Contact | null>(null);

  // ── Mobile state ───────────────────────────────────────────────────────────
  const [mobileTab, setMobileTab] = useState<Tab>("home");
  const [showDetail, setShowDetail] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formContact, setFormContact] = useState<Contact | null>(null);

  // ── Tablet state ───────────────────────────────────────────────────────────
  const [tabletTab, setTabletTab] = useState<Tab>("home");
  const [tabletPanel, setTabletPanel] = useState<TabletPanel>("empty");
  const [tabletFormContact, setTabletFormContact] = useState<Contact | null>(null);

  // ── Shared handlers ────────────────────────────────────────────────────────

  const handleSelectContact = (contact: Contact) => {
    sfx.click();
    setSelectedContact(contact);
    if (isTablet) setTabletPanel("detail");
    else { setShowDetail(true); setShowForm(false); }
  };

  const handleAddContact = () => {
    sfx.click();
    if (isTablet) { setTabletFormContact(null); setTabletPanel("form"); }
    else { setFormContact(null); setShowForm(true); setShowDetail(false); }
  };

  const handleEditContact = (contact: Contact) => {
    sfx.click();
    if (isTablet) { setTabletFormContact(contact); setTabletPanel("form"); }
    else { setFormContact(contact); setShowForm(true); setShowDetail(false); }
  };

  const handleSave = (data: Omit<Contact, "id"> & { id?: number }) => {
    if (data.id !== undefined) {
      const updated = data as Contact;
      setContacts((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      setSelectedContact(updated);
      sfx.success();
      toast.success(`${updated.name}'s profile has been updated.`, {
        description: "Changes have been saved to the directory.",
      });
      if (isTablet) setTabletPanel("detail");
      else { setShowForm(false); setShowDetail(true); }
    } else {
      const newId = contacts.length > 0 ? Math.max(...contacts.map((c) => c.id)) + 1 : 1;
      const newContact: Contact = { ...data, id: newId };
      setContacts((prev) => [...prev, newContact]);
      setSelectedContact(newContact);
      sfx.success();
      toast.success(`${newContact.name} has been added.`, {
        description: "New staff member is now in the directory.",
      });
      if (isTablet) setTabletPanel("detail");
      else { setShowForm(false); setShowDetail(true); }
    }
  };

  const handleDeleteRequest = (contact: Contact) => {
    sfx.click();
    setDeleteTarget(contact);
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    const name = deleteTarget.name;
    setContacts((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    setDeleteTarget(null);
    setSelectedContact(null);
    sfx.delete();
    toast.success(`${name} has been removed.`, {
      description: "The contact has been deleted from the directory.",
    });
    if (isTablet) setTabletPanel("empty");
    else { setShowDetail(false); setShowForm(false); }
  };

  const handleCancelForm = () => {
    sfx.click();
    if (isTablet) {
      if (selectedContact) setTabletPanel("detail");
      else setTabletPanel("empty");
    } else {
      setShowForm(false);
      if (formContact && selectedContact) setShowDetail(true);
    }
  };

  const handleTabChange = (tab: Tab) => {
    sfx.click();
    setMobileTab(tab);
    setShowDetail(false);
    setShowForm(false);
  };

  const handleTabletTabChange = (tab: Tab) => {
    sfx.click();
    setTabletTab(tab);
  };

  // ── Toaster options (shared) ───────────────────────────────────────────────
  const toasterStyle = { fontFamily: '"DM Sans", system-ui, sans-serif', borderRadius: "14px", fontSize: "14px" };

  // ── Tablet layout ──────────────────────────────────────────────────────────

  if (isTablet) {
    const renderTabletMainPanel = () => {
      switch (tabletTab) {
        case "home":
          return <HomeTab contacts={contacts} isTablet={true} onSelect={handleSelectContact} />;
        case "search":
          return <SearchTab contacts={contacts} isTablet={true} onSelect={handleSelectContact} />;
        case "actions":
          return (
            <ActionsTab
              selectedContact={selectedContact}
              isTablet={true}
              onAdd={handleAddContact}
              onEdit={handleEditContact}
              onDelete={handleDeleteRequest}
              onViewContact={handleSelectContact}
            />
          );
        case "settings":
          return <SettingsTab settings={settings} isTablet={true} onChange={updateSettings} />;
      }
    };

    return (
      <div className="flex overflow-hidden" style={{ width: "100vw", height: "100vh", ...a11yStyle }}>
        {/* Column 1: Side nav */}
        <SideNav active={tabletTab} onChange={handleTabletTabChange} />

        {/* Column 2: Tab panel */}
        <div className="w-[290px] flex-shrink-0 border-r border-[rgba(184,33,58,0.1)] flex flex-col overflow-hidden bg-[#f8f5f5]">
          {renderTabletMainPanel()}
        </div>

        {/* Column 3: Detail / form / empty */}
        <div className="flex-1 overflow-hidden bg-[#f8f5f5]">
          {tabletPanel === "empty" && <TabletEmptyState />}
          {tabletPanel === "detail" && selectedContact && (
            <ContactDetail
              contact={selectedContact}
              isTablet={true}
              onEdit={handleEditContact}
              onDelete={handleDeleteRequest}
            />
          )}
          {tabletPanel === "form" && (
            <ContactForm
              contact={tabletFormContact}
              isTablet={true}
              onSave={handleSave}
              onCancel={handleCancelForm}
            />
          )}
        </div>

        <Toaster position="top-right" toastOptions={{ style: toasterStyle }} />
        {deleteTarget && (
          <ConfirmDialog
            title="Delete Contact"
            message={`Remove ${deleteTarget.name} from the directory? This action cannot be undone.`}
            confirmLabel="Delete"
            cancelLabel="Cancel"
            onConfirm={handleDeleteConfirm}
            onCancel={() => { sfx.click(); setDeleteTarget(null); }}
          />
        )}
        <style>{`.scrollbar-hide{scrollbar-width:none}.scrollbar-hide::-webkit-scrollbar{display:none}`}</style>
      </div>
    );
  }

  // ── Mobile layout ──────────────────────────────────────────────────────────

  const renderMobileContent = () => {
    if (showForm) {
      return (
        <ContactForm contact={formContact} isTablet={false} onSave={handleSave} onCancel={handleCancelForm} />
      );
    }
    if (showDetail && selectedContact) {
      return (
        <ContactDetail
          contact={selectedContact}
          isTablet={false}
          onEdit={handleEditContact}
          onDelete={handleDeleteRequest}
          onBack={() => { sfx.click(); setShowDetail(false); }}
        />
      );
    }
    switch (mobileTab) {
      case "home":
        return <HomeTab contacts={contacts} onSelect={handleSelectContact} />;
      case "search":
        return <SearchTab contacts={contacts} onSelect={handleSelectContact} />;
      case "actions":
        return (
          <ActionsTab
            selectedContact={selectedContact}
            onAdd={handleAddContact}
            onEdit={handleEditContact}
            onDelete={handleDeleteRequest}
            onViewContact={handleSelectContact}
          />
        );
      case "settings":
        return <SettingsTab settings={settings} onChange={updateSettings} />;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#e8d4d7]">
      <div
        className="relative flex flex-col overflow-hidden bg-[#f8f5f5]"
        style={{
          width: "min(100vw, 390px)",
          height: "min(100vh, 844px)",
          borderRadius: "min(2.5rem, 0px)",
          boxShadow: "0 32px 80px rgba(26,10,13,0.25), 0 8px 24px rgba(26,10,13,0.12)",
          ...a11yStyle,
        }}
      >
        <div className="flex-1 overflow-hidden">{renderMobileContent()}</div>
        <BottomNav active={mobileTab} onChange={handleTabChange} />
      </div>

      <Toaster position="top-center" toastOptions={{ style: { ...toasterStyle, maxWidth: "340px" } }} />
      {deleteTarget && (
        <ConfirmDialog
          title="Delete Contact"
          message={`Remove ${deleteTarget.name} from the directory? This action cannot be undone.`}
          confirmLabel="Delete"
          cancelLabel="Cancel"
          onConfirm={handleDeleteConfirm}
          onCancel={() => { sfx.click(); setDeleteTarget(null); }}
        />
      )}

      <style>{`.scrollbar-hide{scrollbar-width:none}.scrollbar-hide::-webkit-scrollbar{display:none}`}</style>
    </div>
  );
}
