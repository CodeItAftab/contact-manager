import { useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useContacts } from "@/hooks/useContact";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactForm = ({ className = "", onClose } = {}) => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const { addContact } = useContacts();

  const errors = useMemo(() => {
    const nextErrors = {};

    if (!values.name.trim()) nextErrors.name = "Name is required.";

    if (!values.email.trim()) nextErrors.email = "Email is required.";
    else if (!emailRegex.test(values.email))
      nextErrors.email = "Email address is invalid.";

    if (!values.phone.trim()) nextErrors.phone = "Phone number is required.";
    else {
      const digits = values.phone.replace(/\D/g, "");
      if (digits.length < 10)
        nextErrors.phone = "Phone number must contain at least 10 digits.";
    }

    return nextErrors;
  }, [values]);

  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { id, value } = e.target;
    setValues((v) => ({ ...v, [id]: value }));
  };

  const handleBlur = (e) => {
    const { id } = e.target;
    setTouched((t) => ({ ...t, [id]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) {
      setTouched({ name: true, email: true, phone: true, message: true });
      return;
    }
    try {
      setSubmitting(true);
      await addContact(values);
      setValues({ name: "", email: "", phone: "", message: "" });
      setTouched({});
      setSubmitting(false);
      toast.success("Contact created");
      if (typeof onClose === "function") onClose();
    } catch (err) {
      console.error(err);
      toast.error("Failed to create contact");
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-6 ${className}`}
      noValidate
    >
      <div className="space-y-2">
        <Label htmlFor="name" className="text-[10px] uppercase tracking-widest">
          Name<span className="text-red-500">*</span>
        </Label>
        <Input
          id="name"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.name && !!errors.name}
          aria-describedby={
            touched.name && errors.name ? "name-error" : undefined
          }
          placeholder="E.g. John Doe"
          className="bg-transparent border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary placeholder:text-muted-foreground/50 h-10"
        />
        {touched.name && errors.name && (
          <p id="name-error" className="text-sm text-destructive mt-1">
            {errors.name}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="email"
          className="text-[10px] uppercase tracking-widest"
        >
          Email Address<span className="text-red-500">*</span>
        </Label>
        <Input
          id="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.email && !!errors.email}
          aria-describedby={
            touched.email && errors.email ? "email-error" : undefined
          }
          placeholder="hello@example.com"
          className="bg-transparent border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary placeholder:text-muted-foreground/50 h-10"
        />
        {touched.email && errors.email && (
          <p id="email-error" className="text-sm text-destructive mt-1">
            {errors.email}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="phone"
          className="text-[10px] uppercase tracking-widest"
        >
          Phone Number<span className="text-red-500">*</span>
        </Label>
        <Input
          id="phone"
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.phone && !!errors.phone}
          aria-describedby={
            touched.phone && errors.phone ? "phone-error" : undefined
          }
          placeholder="+1 (000) 000-0000"
          className="bg-transparent border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary placeholder:text-muted-foreground/50 h-10"
        />
        {touched.phone && errors.phone && (
          <p id="phone-error" className="text-sm text-destructive mt-1">
            {errors.phone}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="message"
          className="text-[10px] uppercase tracking-widest"
        >
          Message
        </Label>
        <Textarea
          id="message"
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          resizable="vertical"
          placeholder="Brief details about this connection..."
          className="bg-transparent border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary resize-none placeholder:text-muted-foreground/50 min-h-20"
        />
      </div>

      <Button
        type="submit"
        disabled={!isValid || submitting}
        className="w-full h-12 bg-[#2D3E32] hover:bg-[#1F2B23] rounded-sm text-xs uppercase tracking-widest font-bold inline-flex items-center justify-center gap-2"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Creating...
          </>
        ) : (
          "Create Contact"
        )}
      </Button>
    </form>
  );
};

export default ContactForm;
