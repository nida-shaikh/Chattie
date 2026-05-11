import { useSelector } from "react-redux"; // ✅ NEW
import ContactItem from "./ContactItem";

const ContactList = () => {
  // ✅ Ab contacts Redux ke chatSlice se aayenge
  const contacts = useSelector((state) => state.chat.contacts);

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        {contacts.map((contact, index) => (
          <ContactItem key={contact.id} contact={contact} index={index} />
        ))}
      </div>
    </div>
  );
};

export default ContactList;