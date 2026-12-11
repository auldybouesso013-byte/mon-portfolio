"use client";

import { useEffect, useState } from "react";

export interface ProfileDocument {
  id: string;
  title: string;
  issuer: string;
  year: string;
  href: string;
}

export default function DocumentGallery({
  documents,
}: {
  documents: ProfileDocument[];
}) {
  const [selectedDocument, setSelectedDocument] =
    useState<ProfileDocument | null>(null);

  useEffect(() => {
    if (!selectedDocument) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedDocument(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedDocument]);

  return (
    <>
      <section className="mt-12 border-t border-white/15 pt-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold">
              Diplômes &amp; certifications
            </h2>
            <p className="mt-2 text-sm text-white/60">
              Clique sur un document pour consulter son PDF.
            </p>
          </div>
          <span className="text-xs font-medium uppercase tracking-wider text-purple-300">
            Documents vérifiables
          </span>
        </div>

        {documents.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {documents.map((document) => (
              <button
                key={document.id}
                type="button"
                onClick={() => setSelectedDocument(document)}
                className="group cursor-pointer rounded-2xl border border-white/15 bg-white/[0.03] p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-purple-300/60 hover:bg-purple-400/[0.08] hover:shadow-[0_12px_40px_-20px_rgba(176,38,255,0.8)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-300 motion-reduce:transform-none motion-reduce:transition-none"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex rounded-md bg-purple-500/15 px-2.5 py-1 text-[10px] font-bold tracking-widest text-purple-200">
                      PDF
                    </span>
                    <h3 className="mt-4 text-lg font-semibold transition-colors group-hover:text-purple-200">
                      {document.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/60">
                      {document.issuer} · {document.year}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-xl text-purple-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  >
                    ↗
                  </span>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-200">
                  Cliquer pour consulter
                  <span aria-hidden="true">→</span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-6 rounded-2xl border border-dashed border-white/20 bg-white/[0.02] px-5 py-6 text-sm text-white/60">
            Les diplômes et certifications PDF seront consultables ici dès
            qu’ils seront ajoutés.
          </p>
        )}
      </section>

      {selectedDocument && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-document-title"
          onClick={() => setSelectedDocument(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#100b17] shadow-2xl"
          >
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
              <div>
                <h2
                  id="profile-document-title"
                  className="font-semibold text-white"
                >
                  {selectedDocument.title}
                </h2>
                <p className="mt-1 text-xs text-white/55">
                  {selectedDocument.issuer} · {selectedDocument.year}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={selectedDocument.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/20 px-3 py-2 text-xs font-medium text-white/80 transition hover:border-purple-300 hover:text-white"
                >
                  Ouvrir dans un nouvel onglet
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedDocument(null)}
                  className="rounded-full bg-purple-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-purple-400"
                >
                  Fermer
                </button>
              </div>
            </header>
            <iframe
              src={selectedDocument.href}
              title={`Document PDF : ${selectedDocument.title}`}
              className="min-h-0 flex-1 bg-white"
            />
          </div>
        </div>
      )}
    </>
  );
}
