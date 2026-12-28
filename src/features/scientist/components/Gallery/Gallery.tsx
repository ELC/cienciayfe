import {
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  useRef,
} from "react";
import type { HistoricalImage } from "@scientist";

import { usePreloadedImages } from "./hooks.js";

import { useScientistPage } from "../../hooks/index.js";
import "./Gallery.scss";

type GalleryProps = {
  images: HistoricalImage[];
  label: string;
  /** The wrapped element (e.g. a timeline card) becomes the button. */
  triggerClassName: string;
  /** Rise from the bottom as a sheet instead of sliding from the left. */
  sheet?: boolean;
  children: ReactNode;
};

type GalleryFigureProps = { image: HistoricalImage };

function GalleryFigure({ image }: GalleryFigureProps): ReactElement {
  return (
    <figure className="gallery__figure">
      <img
        className="gallery__image"
        src={image.src}
        alt={image.alt}
        loading="lazy"
      />
      <figcaption className="gallery__caption">
        {image.caption}{" "}
        <a
          className="gallery__credit"
          href={image.source}
          target="_blank"
          rel="noreferrer"
        >
          {image.credit}
        </a>
      </figcaption>
    </figure>
  );
}

export function Gallery(props: GalleryProps): ReactElement {
  const { images, label } = props;
  const {
    text: { openGallery, closeGallery },
  } = useScientistPage();
  const dialog = useRef<HTMLDialogElement>(null);
  usePreloadedImages(images);
  const open = (): void => dialog.current?.showModal();
  const close = (): void => dialog.current?.close();
  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>): void => {
    if (event.target === dialog.current) close();
  };
  const dialogClass =
    props.sheet === true ? "gallery gallery--sheet" : "gallery";
  const figures = images.map((image) => (
    <GalleryFigure key={image.src} image={image} />
  ));
  return (
    <>
      <button
        type="button"
        className={`gallery__trigger ${props.triggerClassName}`}
        onClick={open}
        aria-label={`${openGallery}: ${label}`}
      >
        {props.children}
      </button>
      <dialog
        ref={dialog}
        className={dialogClass}
        aria-label={label}
        onClick={closeOnBackdrop}
      >
        <button
          type="button"
          className="gallery__close"
          onClick={close}
          aria-label={closeGallery}
        >
          ×
        </button>
        <div className="gallery__panel">{figures}</div>
      </dialog>
    </>
  );
}
