import type { ReactElement } from "react";

import { useCountUp } from "./hooks.js";

type CountUpProps = { to: number };

export function CountUp({ to }: CountUpProps): ReactElement {
  const count = useCountUp(to).toLocaleString();
  return <span>{count}</span>;
}
