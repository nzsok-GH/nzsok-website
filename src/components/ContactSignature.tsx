type ContactSignatureProps = {
  name: string;
  role: string;
  phone?: string;
  email: string;
};

const ContactSignature = ({
  name,
  role,
  phone,
  email,
}: ContactSignatureProps) => (
  <div className="contact-signature">
    <p style={{ fontSize: 20, fontWeight: 700, color: "#1c2b3a" }}>
      {name}{" "}
      <span style={{ fontSize: 15, fontWeight: 500, color: "#4a5f75" }}>
        {role}
      </span>
    </p>
    <div className="contact-signature-divider" />
    <div className="contact-signature-links">
      {phone && <a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a>}
      <a href={`mailto:${email}`}>{email}</a>
    </div>
  </div>
);

export default ContactSignature;
