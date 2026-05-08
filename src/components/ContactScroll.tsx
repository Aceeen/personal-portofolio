import { useState } from "react";
import { FaFeatherAlt } from "react-icons/fa";

export default function ContactScroll() {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleCast = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    // Simulate raven flight
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setTimeout(() => setIsSent(false), 5000); // reset
    }, 2000);
  };

  return (
    <section className="min-h-[60vh] bg-transparent py-24 flex justify-center items-center relative z-20">
      <div className="max-w-2xl w-full px-8 text-center">
        <h2 className="text-4xl font-['Cinzel'] text-[#E2DDCB] text-glow mb-4">Send a Raven</h2>
        <p className="text-[#8FA08B] font-['Inter'] mb-12">Leave a message for the archivist.</p>

        <form onSubmit={handleCast} className="flex flex-col gap-10">
          <div className="relative group">
            <input 
              type="text" 
              required
              className="w-full bg-transparent border-0 border-b border-[#3A4234] focus:ring-0 focus:outline-none focus:border-[#8FA08B] text-[#E2DDCB] font-['Playfair_Display'] text-xl py-2 px-0 transition-colors placeholder:text-[#3A4234]"
              placeholder="Your Name"
            />
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8FA08B] group-focus-within:w-full transition-all duration-500 box-glow"></div>
          </div>
          
          <div className="relative group">
            <input 
              type="email" 
              required
              className="w-full bg-transparent border-0 border-b border-[#3A4234] focus:ring-0 focus:outline-none focus:border-[#8FA08B] text-[#E2DDCB] font-['Playfair_Display'] text-xl py-2 px-0 transition-colors placeholder:text-[#3A4234]"
              placeholder="Your Origin (Email)"
            />
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8FA08B] group-focus-within:w-full transition-all duration-500 box-glow"></div>
          </div>

          <div className="relative group">
            <textarea 
              required
              rows={4}
              className="w-full bg-transparent border-0 border-b border-[#3A4234] focus:ring-0 focus:outline-none focus:border-[#8FA08B] text-[#E2DDCB] font-['Inter'] text-lg py-2 px-0 transition-colors placeholder:text-[#3A4234] resize-none"
              placeholder="Your Missive..."
            />
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8FA08B] group-focus-within:w-full transition-all duration-500 box-glow"></div>
          </div>

          <button 
            type="submit"
            disabled={isSending || isSent}
            className="self-center mt-4 group flex items-center justify-center gap-3 px-10 py-3 bg-transparent border border-[#8FA08B] text-[#E2DDCB] font-['Cinzel'] tracking-widest hover:bg-[#8FA08B] hover:text-[#1E2620] transition-all duration-500 overflow-hidden relative w-64 h-12"
          >
            {isSending ? (
              <FaFeatherAlt className="animate-bounce" />
            ) : isSent ? (
               <span className="text-[#1E2620] font-bold">Message Delivered</span>
            ) : (
              <>
                <span>Cast Message</span>
                <FaFeatherAlt className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </>
            )}
            
            {/* Success state background fill manually maintained via disabled state logic */}
            {isSent && <div className="absolute inset-0 bg-[#8FA08B] -z-10"></div>}
          </button>
        </form>
      </div>
    </section>
  );
}
