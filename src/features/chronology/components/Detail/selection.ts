import type { ChurchEvent } from "@church";

import type { Person } from "../../data/index.js";
import type { Cluster } from "../../layout/index.js";

export const SelectionKind = { Life: "life", Church: "church" } as const;
export type SelectionKind = (typeof SelectionKind)[keyof typeof SelectionKind];

export type LifeSelection = {
  kind: typeof SelectionKind.Life;
  id: string;
  person: Person;
  cluster: Cluster;
};

export type ChurchSelection = {
  kind: typeof SelectionKind.Church;
  id: string;
  /** The milestones of the clicked mark: several when they're grouped. */
  events: ChurchEvent[];
};

/** What the detail panel shows. */
export type Selection = LifeSelection | ChurchSelection;

export type Select = (selection: Selection) => void;

/** The panel's open/close state; `onClosed` runs after it animates out. */
export type Panel = {
  closing: boolean;
  onClose: () => void;
  onClosed: () => void;
};

export const DetailMode = { Sheet: "sheet", Drawer: "drawer" } as const;
export type DetailMode = (typeof DetailMode)[keyof typeof DetailMode];
