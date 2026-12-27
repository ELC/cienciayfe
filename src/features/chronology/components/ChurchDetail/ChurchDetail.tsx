import type { ReactElement } from "react";

import { useLocalized } from "@i18n";
import { type ChurchEvent, denominationLabels, useCitationUrl } from "@shared";

import { DetailHeader, Moment, MomentTone } from "../index.js";

import { useChronologyContent } from "../../hooks/index.js";
import "./ChurchDetail.scss";

type ChurchDetailProps = { event: ChurchEvent; onClose: () => void };

export function ChurchDetail({
  event,
  onClose,
}: ChurchDetailProps): ReactElement {
  const { church: content } = useChronologyContent();
  const labels = useLocalized(denominationLabels);
  const citeUrl = useCitationUrl();
  const years =
    event.end === undefined ? `${event.start}` : `${event.start}–${event.end}`;
  const churches = event.denominations.map((name) => labels[name]);
  const heading = {
    kicker: `${years} · ${content.kind}`,
    title: event.title,
    place: `⛪ ${churches.join(", ")}`,
  };
  const look = { tone: MomentTone.Accent, added: false };
  const emblem = <span className="church-detail__emblem" aria-hidden="true" />;
  return (
    <>
      <DetailHeader media={emblem} onClose={onClose}>
        <p className="church-detail__title">{content.title}</p>
      </DetailHeader>
      <Moment heading={heading} look={look}>
        <p className="church-detail__note">
          {event.summary}{" "}
          <a
            className="church-detail__source"
            href={citeUrl(event.source)}
            target="_blank"
            rel="noreferrer"
          >
            {content.source}
          </a>
        </p>
      </Moment>
    </>
  );
}
