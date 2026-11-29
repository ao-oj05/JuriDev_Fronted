"use client";

import { useEffect } from "react";
import type { LegalDocument } from "@/lib/legal/documents";
import LegalDocumentView from "@/components/legal/LegalDocumentView";
import styles from "./LegalModal.module.css";

type LegalModalProps = {
  doc: LegalDocument | null;
  onClose: () => void;
  onAccept: (docId: LegalDocument["id"]) => void;
};

export default function LegalModal({ doc, onClose, onAccept }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
      >
        <div className={styles.header}>
          <h2 id="legal-modal-title" className={styles.title}>
            {doc.title}
          </h2>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label={`Cerrar ${doc.title}`}
          >
            ✕
          </button>
        </div>

        <div className={styles.body} tabIndex={0}>
          <LegalDocumentView doc={doc} />
        </div>

        <div className={styles.footer}>
          <button type="button" className={styles.secondaryBtn} onClick={onClose}>
            Cerrar
          </button>
          <button
            type="button"
            className={styles.acceptBtn}
            onClick={() => {
              onAccept(doc.id);
              onClose();
            }}
          >
            He leído y acepto
          </button>
        </div>
      </div>
    </div>
  );
}
