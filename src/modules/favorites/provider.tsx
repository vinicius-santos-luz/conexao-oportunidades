"use client";
import {
  createContext,
  useContext,
  useSyncExternalStore,
  useState,
  type ReactNode,
} from "react";
import { Bookmark } from "lucide-react";
import { parseFavorites, storageKey, toggleFavorite } from "./storage";

const eventName = "conexao-favorites";
const subscribe = (callback: () => void) => {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) callback();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(eventName, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(eventName, callback);
  };
};
let memory: string | null = null;
let useMemory = false;
function snapshot() {
  try {
    return useMemory ? memory : localStorage.getItem(storageKey);
  } catch {
    return memory;
  }
}
const serverSnapshot = () => null;
const FavoriteContext = createContext({
  ids: [] as string[],
  toggle: (_id: string) => {
    void _id;
  },
});
export const useFavorites = () => useContext(FavoriteContext);
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const value = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [warning, setWarning] = useState("");
  function toggle(id: string) {
    memory = JSON.stringify(toggleFavorite(parseFavorites(snapshot()), id));
    try {
      localStorage.setItem(storageKey, memory);
      useMemory = false;
      setWarning("");
    } catch {
      useMemory = true;
      setWarning(
        "Favoritos disponíveis apenas enquanto esta página estiver aberta.",
      );
    }
    window.dispatchEvent(new Event(eventName));
  }
  return (
    <FavoriteContext.Provider value={{ ids: parseFavorites(value), toggle }}>
      {children}
      <div className="storage-message" role="status">
        {warning}
      </div>
    </FavoriteContext.Provider>
  );
}
export function FavoriteButton({
  id,
  title,
  expanded = false,
}: {
  id: string;
  title: string;
  expanded?: boolean;
}) {
  const { ids, toggle } = useFavorites(),
    saved = ids.includes(id);
  return (
    <button
      type="button"
      className={expanded ? "button secondary" : "icon-button"}
      aria-pressed={saved}
      aria-label={expanded ? undefined : "Favorito: " + title}
      onClick={() => toggle(id)}
    >
      <Bookmark
        size={19}
        fill={saved ? "currentColor" : "none"}
        aria-hidden="true"
      />
      {expanded && "Salvar nos favoritos"}
    </button>
  );
}
