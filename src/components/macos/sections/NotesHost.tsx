"use client";

import { useEffect } from "react";
import { useMacOS } from "@/components/macos/MacOSContext";

function NoteItem({
  id,
  title,
  body,
  color,
  onDismiss,
}: {
  id: string;
  title: string;
  body: string;
  color: string;
  onDismiss: (id: string) => void;
}) {
  useEffect(() => {
    const t = setTimeout(() => onDismiss(id), 6000);
    return () => clearTimeout(t);
  }, [id, onDismiss]);

  return (
    <button
      type="button"
      className="note"
      onClick={() => onDismiss(id)}
    >
      <span className="ico" style={{ background: color }}>
        <svg
          viewBox="0 0 24 24"
          width={22}
          height={22}
          fill="none"
          stroke="#fff"
          strokeWidth={2.2}
          strokeLinecap="round"
        >
          <path d="M12 4c4.7 0 8.5 3.1 8.5 7s-3.8 7-8.5 7c-1 0-2-.1-2.9-.4L5 19.5l1.2-3.4C4.5 14.8 3.5 13 3.5 11c0-3.9 3.8-7 8.5-7Z" />
        </svg>
      </span>
      <span>
        <b>{title}</b>
        <p>{body}</p>
      </span>
      <time>now</time>
    </button>
  );
}

export function NotesHost() {
  const { notifications, dismissNote } = useMacOS();

  return (
    <div className="notes" id="notes" aria-live="polite">
      {notifications.map((n) => (
        <NoteItem
          key={n.id}
          id={n.id}
          title={n.title}
          body={n.body}
          color={n.color}
          onDismiss={dismissNote}
        />
      ))}
    </div>
  );
}