"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

type ExpandableImageProps = Pick<ImageProps, "src" | "alt" | "width" | "height" | "sizes" | "className"> & {
  src: string;
  labels: { enlarge: string; close: string; original: string; zoom: string; fit: string };
};

export function ExpandableImage({ labels, ...image }: ExpandableImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>(".image-dialog-toolbar button:last-child")?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <a className="image-zoom-trigger" href={image.src} aria-label={`${labels.enlarge}: ${image.alt}`}
        onClick={(event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          if (!dialogRef.current?.showModal) return;
          event.preventDefault();
          setOpen(true);
        }}>
        <Image {...image} alt={image.alt} />
        <span className="image-zoom-hint" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" /></svg>
        </span>
      </a>
      <dialog ref={dialogRef} className="image-dialog" aria-label={`${labels.enlarge}: ${image.alt}`}
        onClose={() => { setOpen(false); setZoomed(false); }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button, [tabindex='0']");
          const first = controls[0], last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }}
        onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        {open && (
          <div className="image-dialog-content">
            <div className="image-dialog-toolbar">
              <a href={image.src} target="_blank" rel="noopener noreferrer">{labels.original}</a>
              <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>{zoomed ? labels.fit : labels.zoom}</button>
              <button type="button" onClick={() => dialogRef.current?.close()}>{labels.close} <span aria-hidden="true">×</span></button>
            </div>
            <div className="image-dialog-viewport" data-zoomed={zoomed || undefined} tabIndex={zoomed ? 0 : undefined}
              role={zoomed ? "region" : undefined} aria-label={zoomed ? image.alt : undefined}>
              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="100vw"
                style={zoomed ? { width: `${image.width}px` } : undefined} />
            </div>
            <p>{image.alt}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
