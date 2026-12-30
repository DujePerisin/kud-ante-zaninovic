"use client";

import {
  isFilled,
  type ImageField,
  type KeyTextField,
} from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { HiChevronLeft, HiChevronRight, HiXMark } from "react-icons/hi2";

export type Photo = {
  image: ImageField;
  caption?: KeyTextField;
};

const controlClass =
  "cursor-pointer rounded-full bg-black/60 p-3 text-white transition-colors hover:bg-white/20";

type PhotoGridProps = {
  photos: Photo[];
  /**
   * Small thumbnails, with only the first row (3 on mobile, 4 on desktop)
   * shown until the visitor asks for all.
   */
  compact?: boolean;
};

/** Thumbnails that open in a full-screen viewer (arrows, swipe, Esc). */
export const PhotoGrid = ({ photos, compact = false }: PhotoGridProps) => {
  const [showAll, setShowAll] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const filled = photos.filter((photo) => isFilled.image(photo.image));
  const collapsed = compact && !showAll;

  return (
    <>
      <ul
        className={clsx(
          "grid",
          compact
            ? "grid-cols-3 gap-2 md:grid-cols-4 md:gap-3"
            : "grid-cols-2 gap-3 md:grid-cols-3 md:gap-4",
        )}
      >
        {(collapsed ? filled.slice(0, 4) : filled).map((photo, index) => (
          <li
            key={index}
            className={clsx(collapsed && index === 3 && "hidden md:block")}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Otvori fotografiju ${index + 1} od ${filled.length}`}
              className="group relative block aspect-square w-full cursor-pointer overflow-hidden rounded-xl bg-neutral-800"
            >
              <PrismicNextImage
                field={photo.image}
                fallbackAlt=""
                fill
                sizes={
                  compact
                    ? "(min-width: 768px) 205px, 33vw"
                    : "(min-width: 1152px) 370px, (min-width: 768px) 33vw, 50vw"
                }
                className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {compact && filled.length > 3 && (
        <div
          className={clsx(
            "mt-6 text-center",
            // Four photos already fit in the desktop row.
            filled.length === 4 && "md:hidden",
          )}
        >
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((shown) => !shown)}
            className="cursor-pointer rounded-full border border-current px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-70"
          >
            {showAll
              ? "Prikaži manje"
              : `Prikaži sve fotografije (${filled.length})`}
          </button>
        </div>
      )}

      {openIndex !== null && (
        <Lightbox
          photos={filled}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
};

type LightboxProps = {
  photos: Photo[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

const Lightbox = ({ photos, index, onChange, onClose }: LightboxProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const { image, caption } = photos[index];

  // The native dialog handles Esc, focus trapping and restoring focus.
  useEffect(() => {
    const dialog = dialogRef.current;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;

    if (dialog && !dialog.open) dialog.showModal();
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousOverflow;
    };
  }, []);

  // Closing the dialog itself (not just unmounting it) returns focus to the photo.
  const close = () => dialogRef.current?.close();

  const move = (step: number) =>
    onChange((index + step + photos.length) % photos.length);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Pregled fotografija"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
      onTouchStart={(event) => {
        touchStartX.current =
          event.touches.length === 1 ? event.touches[0].clientX : null;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const distance = event.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 text-white"
    >
      <div
        className="flex h-full flex-col items-center justify-center gap-4 p-4"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <PrismicNextImage
          key={index}
          field={image}
          fallbackAlt=""
          sizes="100vw"
          loading="eager"
          className="h-auto max-h-[80dvh] w-auto max-w-full object-contain"
        />
        <p aria-live="polite" className="text-center text-sm text-neutral-300">
          {caption && <span className="mb-1 block text-base">{caption}</span>}
          {index + 1} / {photos.length}
        </p>
      </div>

      <button
        type="button"
        onClick={close}
        aria-label="Zatvori"
        className={`${controlClass} absolute top-4 right-4`}
      >
        <HiXMark size={24} />
      </button>
      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Prethodna fotografija"
            className={`${controlClass} absolute top-1/2 left-4 -translate-y-1/2`}
          >
            <HiChevronLeft size={24} />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Sljedeća fotografija"
            className={`${controlClass} absolute top-1/2 right-4 -translate-y-1/2`}
          >
            <HiChevronRight size={24} />
          </button>
        </>
      )}
    </dialog>
  );
};
