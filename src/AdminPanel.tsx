import React, { useState } from 'react';
import { Copy, Link as LinkIcon, Check, MessageCircleHeart } from 'lucide-react';

const PREFIXES = [
  "Mr.",
  "Mrs.",
  "Miss",
  "Mr. & Mrs.",
  "Family",
  "Dear"
];

export default function AdminPanel() {
  const [prefix, setPrefix] = useState(PREFIXES[0]);
  const [guestName, setGuestName] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  // Generate URL using current origin
  const baseUrl = window.location.origin;
  
  // Format parameters for the URL
  const generatedLink = guestName.trim() 
    ? `${baseUrl}/?p=${encodeURIComponent(prefix)}&n=${encodeURIComponent(guestName.trim())}`
    : baseUrl;

  const generatedMessage = `Dear ${prefix} ${guestName.trim()} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${generatedLink}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ Ishan & Dilini`;

  const copyToClipboard = async (text: string, type: 'link' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'link') {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      } else {
        setCopiedMessage(true);
        setTimeout(() => setCopiedMessage(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy text: ', err);
      alert("Failed to copy to clipboard");
    }
  };

  return (
    <div className="h-[100dvh] w-full overflow-y-auto bg-[#F9FAFB] flex flex-col items-center py-12 px-4 font-montserrat relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-theme-200 rounded-full blur-[100px] opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-theme-300 rounded-full blur-[100px] opacity-30 pointer-events-none" />
      
      <div className="absolute inset-0 opacity-[0.03] paper-grain pointer-events-none" />

      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-theme-100/50 p-8 md:p-12 relative z-10">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-theme-50 mb-6 shadow-sm border border-theme-100">
            <LinkIcon className="w-8 h-8 text-theme-600" />
          </div>
          <h1 className="font-cinzel text-3xl md:text-5xl text-theme-900 font-bold mb-4">Link Generator</h1>
          <p className="text-stone-500 text-sm md:text-base tracking-wide uppercase">Wedding Invitation Admin</p>
        </div>

        <div className="space-y-8">
          {/* Form Fields */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 ml-2">Select Prefix</label>
              <div className="relative">
                <select 
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                  className="w-full bg-stone-50 border border-theme-200 px-4 py-4 rounded-xl text-stone-800 focus:outline-none focus:border-theme-500 focus:ring-1 focus:ring-theme-500 transition-all font-cinzel text-lg appearance-none cursor-pointer"
                >
                  {PREFIXES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="w-2 h-2 border-r-[1.5px] border-b-[1.5px] border-theme-500 rotate-45 transform -translate-y-1/4" />
                </div>
              </div>
            </div>
            
            <div className="space-y-3 md:col-span-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 ml-2">Guest Name</label>
              <input 
                type="text" 
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Sanjaya"
                className="w-full bg-stone-50 border border-theme-200 px-4 py-4 rounded-xl text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-theme-500 focus:ring-1 focus:ring-theme-500 transition-all font-cinzel text-lg"
              />
            </div>
          </div>

          <hr className="border-theme-100 my-8" />

          {/* Generated Content Preview */}
          <div className="space-y-6">
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-theme-600 mb-3 block">Generated Link</label>
              <div className="bg-theme-50 border border-theme-200 rounded-xl p-4 break-all font-mono text-sm text-stone-700 flex items-center justify-between gap-4">
                <span className="opacity-80">{generatedLink}</span>
                <button 
                  onClick={() => copyToClipboard(generatedLink, 'link')}
                  className="shrink-0 p-2 bg-white rounded-lg border border-theme-200 shadow-sm hover:shadow hover:border-theme-300 transition-all text-theme-700 flex items-center justify-center gap-2"
                  title="Copy Link Only"
                >
                  {copiedLink ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-theme-600 mb-3 block">Message Template</label>
              <div className="bg-theme-50 border border-theme-200 rounded-xl p-6 font-montserrat text-sm text-stone-700 whitespace-pre-wrap leading-relaxed">
                {generatedMessage}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-end border-t border-theme-100 mt-8">
            <button
              onClick={() => copyToClipboard(generatedLink, 'link')}
              className="flex items-center justify-center gap-3 bg-white border-2 border-theme-600 text-theme-700 px-8 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-theme-50 transition-colors"
            >
              {copiedLink ? <Check className="w-4 h-4 text-green-600" /> : <LinkIcon className="w-4 h-4" />}
              {copiedLink ? "Link Copied!" : "Copy Link Only"}
            </button>
            <button
              onClick={() => copyToClipboard(generatedMessage, 'message')}
              className="flex items-center justify-center gap-3 bg-theme-800 text-white px-8 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-theme-900 transition-colors shadow-lg shadow-theme-900/20"
            >
              {copiedMessage ? <Check className="w-4 h-4" /> : <MessageCircleHeart className="w-4 h-4" />}
              {copiedMessage ? "Message Copied!" : "Copy Full Message"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
