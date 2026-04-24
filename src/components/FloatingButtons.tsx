import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  return (
    <div className="fab">
      {/* WhatsApp */}
      <a
        href="https://wa.me/919767551666?text=Hello, I am interested in your construction services. Please get in touch."
        target="_blank"
        rel="noopener noreferrer"
        className="fab-btn fab-whatsapp pulse-gold"
        aria-label="WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>

      {/* Call */}
      <a
        href="tel:+919767551666"
        className="fab-btn fab-call"
        aria-label="Call Now"
        title="Call +91 97675 51666"
      >
        <Phone size={22} />
      </a>
    </div>
  );
}
