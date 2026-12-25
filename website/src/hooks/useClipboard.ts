import React from "react";

export function useClipboard() {
  const [copied, setCopied] = React.useState("");
  const [copyError, setCopyError] = React.useState("");
  const resetTimer = React.useRef<number | null>(null);

  React.useEffect(() => () => {
    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
  }, []);

  async function copyText(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setCopyError("");
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(""), 1600);
    } catch (error) {
      setCopied("");
      setCopyError("No se pudo copiar. Revisa los permisos del portapapeles.");
      console.error("Could not copy the snippet to the clipboard.", error);
    }
  }

  return { copied, copyError, copyText };
}
