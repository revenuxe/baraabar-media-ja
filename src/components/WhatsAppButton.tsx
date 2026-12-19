const WhatsAppButton = () => {
  const phoneNumber = "919886285028";
  const message = encodeURIComponent(
    "Hi Baraabar, I'd like to talk about a website project.",
  );
  const url = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent ring-8 ring-accent/15 shadow-lg transition-transform hover:scale-110"
      aria-label="Chat with Baraabar on WhatsApp"
    >
      <img src="/whatsapp.svg" alt="" aria-hidden="true" className="h-7 w-7" />
    </a>
  );
};

export default WhatsAppButton;
