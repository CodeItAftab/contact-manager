import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";
import ContactForm from "./ContactForm";

const Header = () => {
  const [isMobileFormOpen, setIsMobileFormOpen] = useState(false);
  return (
    <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-black/5 pb-8 lg:pb-6">
      <div className="space-y-1">
        <h1 className="text-4xl lg:text-6xl font-serif tracking-tight leading-none">
          Contact Manager
        </h1>
        <p className="text-muted-foreground tracking-wide font-medium uppercase text-[10px]">
          Manage your contacts effortlessly
        </p>
      </div>

      {/* Mobile "Add Contact" Button */}
      <div className="lg:hidden">
        <Dialog open={isMobileFormOpen} onOpenChange={setIsMobileFormOpen}>
          <DialogTrigger asChild>
            <Button className="w-full rounded-full bg-[#2D3E32] hover:bg-[#1F2B23] text-white py-6">
              <UserPlus className="w-4 h-4 mr-2" />
              Add New Contact
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] bg-[#F5F2F0] border-none">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">
                Create Contact
              </DialogTitle>
            </DialogHeader>
            <ContactForm onClose={() => setIsMobileFormOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
};

export default Header;
