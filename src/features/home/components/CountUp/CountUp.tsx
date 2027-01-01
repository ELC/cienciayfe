import type { ReactElement } from "react";

import { useCountUp } from "./hooks.js";

type CountUpProps = { to: number };

export function CountUp({ to }: CountUpProps): ReactElement {
  return <span>{useCountUp(to).toLocaleString()}</span>;
}
