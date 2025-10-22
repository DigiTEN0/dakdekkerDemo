import { MessageCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

interface WhatsAppButtonProps {
  phoneNumber: string;
}

export default function WhatsAppButton({ phoneNumber }: WhatsAppButtonProps) {
  const handleClick = () => {
    window.open(`https://wa.me/${phoneNumber}`, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center hover-elevate active-elevate-2 group"
      data-testid="button-whatsapp"
      aria-label="Contact via WhatsApp"
    >
      <SiWhatsapp className="w-7 h-7 text-white" />
      <span className="absolute right-full mr-3 bg-gray-900 text-white px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Chat via WhatsApp
      </span>
    </button>
  );
}
