import api from "@/lib/api";
import React, { createContext, useEffect, useState } from "react";
import { toast } from "sonner";

const ContactsContext = createContext(null);

const ContactsProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/contacts");
      setContacts(res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch contacts");
      toast.error("Failed to fetch contacts");
    } finally {
      setLoading(false);
    }
  };

  const addContact = async (contact) => {
    try {
      const res = await api.post("/create", contact);
      setContacts((prev) => [...prev, res.data]);
      return res.data;
    } catch (err) {
      console.error(err);
      setError("Failed to add contact");
      throw err;
    }
  };

  const deleteContact = async (id) => {
    try {
      await api.delete(`/delete/${id}`);
      setContacts((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete contact");
      throw err;
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <ContactsContext.Provider
      value={{
        contacts,
        loading,
        error,
        addContact,
        deleteContact,
        fetchContacts,
      }}
    >
      {children}
    </ContactsContext.Provider>
  );
};

export { ContactsProvider, ContactsContext };
