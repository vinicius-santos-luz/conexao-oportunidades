"use client";
import { useSyncExternalStore, useState } from "react";
import { Copy, MessageCircle, Share2 } from "lucide-react";
const subscribe = () => () => {};
const serverOrigin = () => "";
const serverShare = () => false;
export function Share({ title, slug }: { title: string; slug: string }) {
  const origin = useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    serverOrigin,
  );
  const native = useSyncExternalStore(
    subscribe,
    () => typeof navigator.share === "function",
    serverShare,
  );
  const url = origin
    ? new URL("/oportunidades/" + slug + "/", origin).href
    : "";
  const [manual, setManual] = useState(false);
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setManual(false);
      setStatus("Link copiado.");
    } catch {
      setManual(true);
      setStatus("Selecione e copie o endereço abaixo.");
    }
  }
  async function share() {
    try {
      await navigator.share({ title, url });
      setStatus("Link compartilhado.");
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError"))
        await copy();
    }
  }
  return (
    <section className="detail-box">
      <h2>Compartilhar</h2>
      <div className="actions">
        {url && (
          <a
            className="button secondary"
            href={
              "https://wa.me/?text=" + encodeURIComponent(title + " " + url)
            }
            rel="noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp
          </a>
        )}
        {native && (
          <button type="button" className="button secondary" onClick={share}>
            <Share2 size={18} aria-hidden="true" /> Compartilhar
          </button>
        )}
        <button
          type="button"
          className="button secondary"
          onClick={copy}
          disabled={!url}
        >
          <Copy size={18} aria-hidden="true" /> Copiar link
        </button>
      </div>
      <p role="status">{status}</p>
      {manual && (
        <label>
          Link da oportunidade
          <input
            type="url"
            value={url}
            readOnly
            onFocus={(event) => event.target.select()}
          />
        </label>
      )}
    </section>
  );
}
