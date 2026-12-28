import type { ReactElement, ReactNode } from "react";

import { useChronologyPage } from "../../hooks/index.js";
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
  const {
    text: { close },
  } = useChronologyPage();
  return (
    <div className="detail-header">
      {media}
      {children}
      <button
        type="button"
        className="detail-header__close"
        onClick={onClose}
        aria-label={close}
      >
        ×
      </button>
    </div>
  );
}
