import ContactForm from "./components/ContactForm";
import Header from "./components/Header";
import ContactLilst from "./components/ContactLilst";
import { ContactsProvider } from "@/context/contact";
import { Toaster } from "sonner";

function App() {
  return (
    <ContactsProvider>
      <div className="min-h-screen bg-[#F5F2F0] font-sans text-[#1A1A1A] p-6 md:p-12 lg:p-12 selection:bg-primary/20">
        <div className="max-w-6xl mx-auto space-y-6 md:space-y-4">
          {/* Header Section */}
          <Header />

          {/* Main Content Section */}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Form Section - Hidden on mobile, shown on large screens */}
            <aside className="hidden lg:col-span-4 lg:block space-y-">
              <div className="sticky top-12 space-y-4">
                <div className="space-y-1">
                  <h2 className="text-3xl font-serif">Add New Contact</h2>
                </div>
                <ContactForm />
              </div>
            </aside>

            {/* List Section */}
            <ContactLilst />
          </div>
        </div>
      </div>
      <Toaster position="top-right" richColors />
    </ContactsProvider>
  );
}

export default App;
