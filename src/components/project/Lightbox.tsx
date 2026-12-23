"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Screen } from "@/types/data";
import TrimmedImage from "./TrimmedImage";

type LightboxProps = {
  screen: Screen;
  onClose: () => void;
};

const Lightbox = ({ screen, onClose }: LightboxProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={screen.caption}
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-[rgb(18_19_20/0.86)]"
      onClose={onClose}
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close"
        className="block cursor-zoom-out overflow-hidden rounded-md"
      >
        {screen.trimMargins ? (
          <span className="block w-[min(96vw,calc(94vh*1.47))]">
            <TrimmedImage
              src={screen.image}
              alt={screen.caption}
              sizes="136vw"
            />
          </span>
        ) : (
          <Image
            src={screen.image}
            alt={screen.caption}
            sizes="96vw"
            className="h-auto max-h-[94vh] w-auto max-w-[96vw]"
          />
        )}
      </button>
    </dialog>
  );
};

export default Lightbox;
