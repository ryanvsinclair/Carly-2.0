import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send, Phone, DollarSign, X } from "lucide-react";

const jade = "#00A86B";
const gold = "#FFD700";

interface Message {
  text: string;
  sender: "user" | "dealer";
  timestamp: Date;
}

interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  price: string;
  image: string;
  dealer: {
    name: string;
    phone: string;
    email: string;
    allowsCalls?: boolean;
  };
}

interface ChatDetailProps {
  car: Car;
  messages: Message[];
  onBack: () => void;
  onSendMessage: (text: string) => void;
  isDarkMode: boolean;
}

export default function ChatDetail({ car, messages, onBack, onSendMessage, isDarkMode }: ChatDetailProps) {
  const [messageText, setMessageText] = React.useState("");
  const [offerAmount, setOfferAmount] = React.useState("");
  const [showOfferPopup, setShowOfferPopup] = React.useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (messageText.trim()) {
      onSendMessage(messageText);
      setMessageText("");
    }
  };

  const handleCall = () => {
    if (car.dealer.allowsCalls !== false) {
      window.location.href = `tel:${car.dealer.phone}`;
    }
  };

  const handleSendOffer = () => {
    if (offerAmount.trim()) {
      onSendMessage(`I'd like to offer $${offerAmount} for this vehicle.`);
      setOfferAmount("");
      setShowOfferPopup(false);
    }
  };

  return (
    <>
    <div className="relative flex flex-col h-screen" style={{ backgroundColor: isDarkMode ? '#000000' : '#f5f3e8' }}>
      <div 
        className="fixed inset-0 transition-opacity duration-300 pointer-events-none"
        style={{
          background: isDarkMode 
            ? 'radial-gradient(circle at top, rgba(255,215,0,0.12), transparent 55%), radial-gradient(circle at bottom, rgba(0,168,107,0.18), transparent 55%)'
            : 'radial-gradient(circle at top, rgba(255,215,0,0.15), transparent 55%), radial-gradient(circle at bottom, rgba(0,168,107,0.12), transparent 55%)'
        }}
      />
      {/* Header */}
      <div className="relative bg-neutral-900/80 border-b border-neutral-800 px-4 py-3 flex items-center gap-3 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="hover:bg-neutral-800 relative"
          style={{
            filter: 'drop-shadow(0 0 8px rgba(0, 168, 107, 0.6)) drop-shadow(0 0 16px rgba(255, 215, 0, 0.4))'
          }}
        >
          <ArrowLeft className="w-5 h-5" style={{ color: '#00A86B' }} />
        </Button>
        <img
          src={car.image}
          alt={`${car.make} ${car.model}`}
          className="w-10 h-10 object-cover rounded-lg"
        />
        <div className="flex-1">
          <h2 className="font-semibold text-sm">
            {car.year} {car.make} {car.model}
          </h2>
          <p className="text-xs text-neutral-400">{car.dealer.name}</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowOfferPopup(true)}
          className="hover:bg-neutral-800 text-xs px-3"
          style={{ color: gold }}
        >
          <DollarSign className="w-4 h-4 mr-1" />
          Send Offer
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleCall}
          disabled={car.dealer.allowsCalls === false}
          className="hover:bg-neutral-800 disabled:opacity-50"
          style={{ color: car.dealer.allowsCalls !== false ? jade : undefined }}
        >
          <Phone className="w-5 h-5" />
        </Button>
      </div>

      {/* Messages */}
      <div className="relative flex-1 overflow-y-auto px-4 py-6 space-y-4 z-10">
        {messages.length === 0 ? (
          <div className="text-center py-12 text-neutral-400">
            <p>No messages yet</p>
            <p className="text-sm mt-2">Start the conversation!</p>
          </div>
        ) : (
          messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                  message.sender === "user"
                    ? "bg-gradient-to-br from-emerald-500 to-green-600 text-white"
                    : "bg-neutral-800 text-neutral-100"
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="relative bg-neutral-900/80 border-t border-neutral-800 px-4 py-3 z-10">
        <div className="flex gap-2">
          <Input
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-neutral-800 border-neutral-700 focus:border-emerald-500"
          />
          <Button
            onClick={handleSend}
            disabled={!messageText.trim()}
            className="px-4"
            style={{ backgroundColor: jade }}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>

    {/* Offer Popup */}
    {showOfferPopup && (
      <div 
        className="fixed inset-0 z-50 backdrop-blur-sm flex items-end justify-center p-4"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.5)'
        }}
        onClick={() => setShowOfferPopup(false)}
      >
        <div 
          className="rounded-2xl w-full max-w-lg transition-colors duration-300 mb-4"
          style={{
            backgroundColor: isDarkMode ? '#171717' : '#ffffff',
            color: isDarkMode ? '#ffffff' : '#1a1a1a'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-semibold">Make an Offer</h3>
              <button
                onClick={() => setShowOfferPopup(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                  color: isDarkMode ? '#ffffff' : '#1a1a1a'
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div 
              className="rounded-lg p-3"
              style={{
                backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
              }}
            >
              <p className="text-sm font-semibold mb-1">{car.year} {car.make} {car.model}</p>
              <p className="text-sm" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Listed price: {car.price}</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Your Offer</label>
              <div className="flex items-center gap-2">
                <span className="text-2xl" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>$</span>
                <Input
                  type="number"
                  value={offerAmount}
                  onChange={(e) => setOfferAmount(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendOffer()}
                  placeholder="Enter amount"
                  className="flex-1 text-lg"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                    color: isDarkMode ? '#ffffff' : '#1a1a1a',
                    border: `1px solid ${isDarkMode ? '#404040' : '#d1d5db'}`
                  }}
                  autoFocus
                />
              </div>
            </div>

            <Button
              onClick={handleSendOffer}
              disabled={!offerAmount.trim()}
              className="w-full py-6 text-lg font-semibold rounded-lg transition-all"
              style={{ 
                background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                boxShadow: `0 8px 32px rgba(255, 215, 0, 0.3)`,
                color: '#000'
              }}
            >
              <DollarSign className="w-5 h-5 mr-2" />
              Send Offer
            </Button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
