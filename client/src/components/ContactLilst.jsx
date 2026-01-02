import { useMemo } from "react";
import { useContacts } from "@/hooks/useContact";
import Contact from "./Contact";
import { Loader2 } from "lucide-react";

const ContactLilst = () => {
  const { loading, contacts } = useContacts();

  const sortedContacts = useMemo(() => {
    if (!Array.isArray(contacts)) return contacts;
    return [...contacts].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }, [contacts]);

  return (
    <main className="lg:col-span-8 space-y-12">
      <div className="flex items-center justify-between border-b border-black/5 pb-4">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
          All Contacts ({contacts.length})
        </span>
      </div>

      {loading ? (
        <div className="py-24 text-center space-y-4 bg-white/20 rounded-xl border border-dashed border-black/10">
          <div className="flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
          <p className="font-serif text-xl">Loading contacts...</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {contacts.length > 0 ? (
            sortedContacts.map((contact) => (
              <Contact key={contact._id} contact={contact} />
            ))
          ) : (
            <div className="py-24 text-center space-y-4 bg-white/20 rounded-xl border border-dashed border-black/10">
              <p className="font-serif text-xl">No contacts yet</p>
            </div>
          )}
        </div>
      )}
    </main>
  );
};

export default ContactLilst;
