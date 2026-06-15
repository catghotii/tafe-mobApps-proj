import { useState, useEffect } from "react";
import { Toaster, toast } from "sonner";
import { Users, Search, SlidersHorizontal } from "lucide-react";

import { ContactDetail } from "./components/ContactDetail";
import { ContactForm } from "./components/ContactForm";
import { ConfirmDialog } from "./components/ConfirmDialog";
import { HomeTab } from "./components/HomeTab";
import { SearchTab } from "./components/SearchTab";
import { ActionsTab } from "./components/ActionsTab";
import { Contact, INITIAL_CONTACTS } from "./types";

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
  const isTablet = vp.width >= 768;
  const isLandscape = vp.width > vp.height;
  return { ...vp, isTablet, isLandscape };
}

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab = "home" | "search" | "actions";
type TabletPanel = "empty" | "detail" | "form";

// ─── Shared nav items ─────────────────────────────────────────────────────────

const NAV_ITEMS: { id: Tab; label: string; Icon: typeof Users }[] = [
  { id: "home", label: "Directory", Icon: Users },
  { id: "search", label: "Search", Icon: Search },
  { id: "actions", label: "Actions", Icon: SlidersHorizontal },
];

// ─── Mobile bottom nav ────────────────────────────────────────────────────────

function BottomNav({ active, onChange }: { active: Tab; onChange: (tab: Tab) => void }) {
  return (
    <div className="flex-shrink-0 bg-white border-t border-[rgba(184,33,58,0.1)]">
      <div className="flex items-stretch">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className="flex-1 flex flex-col items-center justify-center gap-1 py-3 active:opacity-70 transition-opacity"
            >
              <div className={`p-1.5 rounded-xl transition-colors ${isActive ? "bg-[#fdf0f2]" : ""}`}>
                <Icon
                  size={21}
                  className={`transition-colors ${isActive ? "text-[#b8213a]" : "text-[#d4a0aa]"}`}
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
              </div>
              <span className={`text-[10px] font-semibold tracking-wide transition-colors ${isActive ? "text-[#b8213a]" : "text-[#d4a0aa]"}`}>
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

function SideNav({ active, onChange }: { active: Tab; onChange: (tab: Tab) => void }) {
  return (
    <div className="w-[70px] bg-[#1a0a0d] flex flex-col items-center py-5 gap-1 flex-shrink-0">
      {/* Logo mark */}
      <div className="w-10 h-10 rounded-xl bg-[#b8213a] flex items-center justify-center mb-5 flex-shrink-0">
        <span className="text-white font-black text-[17px] tracking-tight">R</span>
      </div>

      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            title={label}
            className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors ${
              isActive
                ? "bg-[#b8213a]"
                : "hover:bg-[rgba(255,255,255,0.08)] active:bg-[rgba(255,255,255,0.14)]"
            }`}
          >
            <Icon
              size={19}
              className="text-white"
              strokeWidth={isActive ? 2.5 : 1.5}
            />
            <span className="text-[9px] font-semibold text-[rgba(255,255,255,0.65)] tracking-wide leading-none mt-0.5">
              {{ home: "Dir.", search: "Search", actions: "Act." }[id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Tablet empty state ───────────────────────────────────────────────────────

function TabletEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-8">
      <div className="w-20 h-20 rounded-full bg-[#fdf0f2] flex items-center justify-center">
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

  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);

  // Shared: selected contact persists across all tabs on both layouts
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Contact | null>(null);

  // ── Mobile state ───────────────────────────────────────────────────────────
  const [mobileTab, setTab] = useState<Tab>("home");
  const [showDetail, setShowDetail] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formContact, setFormContact] = useState<Contact | null>(null);

  // ── Tablet state ───────────────────────────────────────────────────────────
  const [tabletTab, setTabletTab] = useState<Tab>("home");
  const [tabletPanel, setTabletPanel] = useState<TabletPanel>("empty");
  const [tabletFormContact, setTabletFormContact] = useState<Contact | null>(null);

  // ── Handlers (shared) ──────────────────────────────────────────────────────

  const handleSelectContact = (contact: Contact) => {
    setSelectedContact(contact);
    if (isTablet) {
      setTabletPanel("detail");
    } else {
      setShowDetail(true);
      setShowForm(false);
    }
  };

  const handleAddContact = () => {
    if (isTablet) {
      setTabletFormContact(null);
      setTabletPanel("form");
    } else {
      setFormContact(null);
      setShowForm(true);
      setShowDetail(false);
    }
  };

  const handleEditContact = (contact: Contact) => {
    if (isTablet) {
      setTabletFormContact(contact);
      setTabletPanel("form");
    } else {
      setFormContact(contact);
      setShowForm(true);
      setShowDetail(false);
    }
  };

  const handleSave = (data: Omit<Contact, "id"> & { id?: number }) => {
    if (data.id !== undefined) {
      const updated: Contact = { ...(data as Contact) };
      setContacts((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      setSelectedContact(updated);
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
      toast.success(`${newContact.name} has been added.`, {
        description: "New staff member is now in the directory.",
      });
      if (isTablet) setTabletPanel("detail");
      else { setShowForm(false); setShowDetail(true); }
    }
  };

  const handleDeleteRequest = (contact: Contact) => {
    setDeleteTarget(contact);
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    const name = deleteTarget.name;
    setContacts((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    setDeleteTarget(null);
    setSelectedContact(null);
    toast.success(`${name} has been removed.`, {
      description: "The contact has been deleted from the directory.",
    });
    if (isTablet) { setTabletPanel("empty"); }
    else { setShowDetail(false); setShowForm(false); }
  };

  const handleCancelForm = () => {
    if (isTablet) {
      if (selectedContact) setTabletPanel("detail");
      else setTabletPanel("empty");
    } else {
      setShowForm(false);
      if (formContact && selectedContact) setShowDetail(true);
    }
  };

  const handleTabChange = (tab: Tab) => {
    setTab(tab);
    setShowDetail(false);
    setShowForm(false);
  };

  // ── Tablet layout ──────────────────────────────────────────────────────────

  if (isTablet) {
    const handleTabletTabChange = (tab: Tab) => {
      setTabletTab(tab);
    };

    const renderTabletMainPanel = () => {
      switch (tabletTab) {
        case "home":
          return (
            <HomeTab
              contacts={contacts}
              isTablet={true}
              onSelect={handleSelectContact}
            />
          );
        case "search":
          return (
            <SearchTab
              contacts={contacts}
              isTablet={true}
              onSelect={handleSelectContact}
            />
          );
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
      }
    };

    return (
      <div
        className="flex overflow-hidden bg-[#f8f5f5]"
        style={{ width: "100vw", height: "100vh", fontFamily: '"DM Sans", system-ui, sans-serif' }}
      >
        {/* Column 1: Side nav */}
        <SideNav active={tabletTab} onChange={handleTabletTabChange} />

        {/* Column 2: Tab content panel */}
        <div className="w-[290px] flex-shrink-0 border-r border-[rgba(184,33,58,0.1)] flex flex-col overflow-hidden">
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

        <Toaster
          position="top-right"
          toastOptions={{ style: { fontFamily: '"DM Sans", system-ui, sans-serif', borderRadius: "14px", fontSize: "14px" } }}
        />
        {deleteTarget && (
          <ConfirmDialog
            title="Delete Contact"
            message={`Remove ${deleteTarget.name} from the directory? This action cannot be undone.`}
            confirmLabel="Delete"
            cancelLabel="Cancel"
            onConfirm={handleDeleteConfirm}
            onCancel={() => setDeleteTarget(null)}
          />
        )}
        <style>{`.scrollbar-hide{scrollbar-width:none}.scrollbar-hide::-webkit-scrollbar{display:none}`}</style>
      </div>
    );
  }

  // ── Mobile layout ──────────────────────────────────────────────────────────

  // Determine what to show in the content area
  const renderMobileContent = () => {
    // Form takes full priority
    if (showForm) {
      return (
        <ContactForm
          contact={formContact}
          isTablet={false}
          onSave={handleSave}
          onCancel={handleCancelForm}
        />
      );
    }

    // Detail overlay over tab content
    if (showDetail && selectedContact) {
      return (
        <ContactDetail
          contact={selectedContact}
          isTablet={false}
          onEdit={handleEditContact}
          onDelete={handleDeleteRequest}
          onBack={() => setShowDetail(false)}
        />
      );
    }

    // Tab content
    switch (mobileTab) {
      case "home":
        return (
          <HomeTab
            contacts={contacts}
            onSelect={handleSelectContact}
          />
        );
      case "search":
        return (
          <SearchTab
            contacts={contacts}
            onSelect={handleSelectContact}
          />
        );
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
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#e8d4d7]">
      <div
        className="relative flex flex-col overflow-hidden bg-[#f8f5f5]"
        style={{
          width: "min(100vw, 390px)",
          height: "min(100vh, 844px)",
          fontFamily: '"DM Sans", system-ui, sans-serif',
          borderRadius: "min(2.5rem, 0px)",
          boxShadow: "0 32px 80px rgba(26,10,13,0.25), 0 8px 24px rgba(26,10,13,0.12)",
        }}
      >
        {/* Content area */}
        <div className="flex-1 overflow-hidden">
          {renderMobileContent()}
        </div>

        {/* Bottom nav — always visible */}
        <BottomNav active={mobileTab} onChange={handleTabChange} />
      </div>

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: '"DM Sans", system-ui, sans-serif',
            borderRadius: "14px",
            fontSize: "14px",
            maxWidth: "340px",
          },
        }}
      />
      {deleteTarget && (
        <ConfirmDialog
          title="Delete Contact"
          message={`Remove ${deleteTarget.name} from the directory? This action cannot be undone.`}
          confirmLabel="Delete"
          cancelLabel="Cancel"
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      <style>{`.scrollbar-hide{scrollbar-width:none}.scrollbar-hide::-webkit-scrollbar{display:none}`}</style>
    </div>
  );
}
