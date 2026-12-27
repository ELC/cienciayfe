import type { ReactElement, ReactNode } from "react";

import { chronologyContent } from "../../data/index.js";

import "./DetailHeader.scss";

type DetailHeaderProps = {
  media: ReactNode;
  onClose: () => void;
  children: ReactNode;
};

/** Image, heading and the close button, in one row. */
export function DetailHeader({
  media,
  onClose,
  children,
}: DetailHeaderProps): ReactElement {
  return (
    <div className="detail-header">
      {media}
      {children}
      <button
        type="button"
        className="detail-header__close"
        onClick={onClose}
        aria-label={chronologyContent.close}
      >
        ×
      </button>
    </div>
  );
}
