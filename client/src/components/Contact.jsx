import { Mail, Phone, Trash2, MessageSquare, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { useContacts } from "@/hooks/useContact";
import { toast } from "sonner";

const Contact = ({ contact }) => {
  const [deleting, setDeleting] = useState(false);
  const { deleteContact } = useContacts();

  return (
    <div
      key={contact.id}
      className="group relative bg-white/40 hover:bg-white border border-transparent hover:border-black/5 p-6 md:p-8 rounded-xl transition-all duration-300 flex flex-col md:flex-row md:items-start md:justify-between gap-6"
    >
      <div className="space-y-4 w-full">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#E5E1DE] flex items-center justify-center text-[#2D3E32] font-serif italic text-lg flex-shrink-0">
              {contact.name.charAt(0)}
            </div>
            <h3 className="text-xl md:text-2xl font-serif">{contact.name}</h3>
          </div>
          <div className="flex flex-col md:flex-row flex-wrap gap-x-6 gap-y-2 pl-13">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="w-3.5 h-3.5" />
              {contact.email}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="w-3.5 h-3.5" />
              {contact.phone}
            </div>
          </div>
        </div>

        {contact.message && (
          <div className="pl-0 md:pl-13">
            <div className="bg-[#2D3E32]/5 rounded-lg p-4 flex gap-3 items-start border border-[#2D3E32]/10">
              <MessageSquare className="w-4 h-4 text-[#2D3E32]/40 mt-1 shrink-0" />
              <p className="text-sm leading-relaxed text-[#2D3E32]/80 italic">
                {contact.message}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="absolute top-4 right-4 z-10 md:relative md:flex md:items-start md:gap-4 md:self-start">
        <Button
          variant="ghost"
          size="icon"
          className="text-destructive hover:bg-destructive/10 hover:text-destructive rounded-full inline-flex transition-colors"
          onClick={async () => {
            setDeleting(true);
            try {
              await deleteContact(contact._id);
              toast.success("Contact deleted");
            } catch (err) {
              console.error(err);
              toast.error("Failed to delete contact");
            } finally {
              setDeleting(false);
            }
          }}
          disabled={deleting}
          aria-busy={deleting}
          title={deleting ? "Deleting..." : "Delete contact"}
        >
          {deleting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Trash2 className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
};

export default Contact;
