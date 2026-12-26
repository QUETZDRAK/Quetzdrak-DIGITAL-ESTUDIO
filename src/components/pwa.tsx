"use client";

import { useEffect, useState } from "react";
import { Download, MessageCircle } from "lucide-react";

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export function PwaManager() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);

  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (!prompt) return null;
  return (
    <button
      className="pwa-install"
      type="button"
      onClick={async () => {
        await prompt.prompt();
        const choice = await prompt.userChoice;
        if (choice.outcome === "accepted") setPrompt(null);
      }}
    >
      <Download size={16} /> Instalar app
    </button>
  );
}

export function WhatsAppButton({ className = "" }: { className?: string }) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  const text = encodeURIComponent("Hola QUETZDRAK, quiero desarrollar una idea.");
  const href = number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
  return (
    <a className={`whatsapp-button ${className}`} href={href} target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp">
      <MessageCircle size={20} strokeWidth={1.8} />
      <span>WhatsApp</span>
    </a>
  );
}
