"use client";

import { useState } from "react";
import Icon from "../components/Icon";

export interface ProfileDocument {
  id: string;
  title: string;
  issuer: string;
  year: string;
  href: string;
}

export default function DocumentGallery({ documents }: { documents: ProfileDocument[] }) {
  const [selected, setSelected] = useState<ProfileDocument | null>(null);

  if (!documents.length) {
    return <p>Les diplômes et certifications PDF seront consultables ici dès qu’ils seront ajoutés.</p>;
  }

  return (
    <>
      <ul className="docs">
        {documents.map((d) => (
          <li key={d.id}>
            <button type="button" onClick={() => setSelected(d)}>
              <span className="doc-sheet" aria-hidden="true">PDF</span>
              <span className="doc-title">{d.title}</span>
              <span className="doc-meta">{d.issuer} · {d.year}</span>
              <Icon d="M7 17L17 7M8 7h9v9" size={20} />
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <dialog
          className="viewer"
          aria-labelledby="document-title"
          ref={(d) => { if (d && !d.open) d.showModal(); }}
          onClose={() => setSelected(null)}
          onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        >
          <div className="viewer-body">
            <header>
              <div>
                <h3 id="document-title">{selected.title}</h3>
                <p>{selected.issuer} · {selected.year}</p>
              </div>
              <form method="dialog" className="row">
                <a className="btn ghost" href={selected.href} target="_blank" rel="noreferrer">Ouvrir dans un nouvel onglet</a>
                <button className="btn primary">Fermer</button>
              </form>
            </header>
            <iframe src={selected.href} title={`Document PDF : ${selected.title}`} />
          </div>
        </dialog>
      )}
    </>
  );
}
