import type { ReactElement } from "react";

import { type ChurchEvent, citationUrl, denominationLabels } from "@shared";

import { chronologyContent } from "../../data/index.js";
import { DetailHeader, Moment, MomentTone } from "../index.js";

import "./ChurchDetail.scss";

const { church: content } = chronologyContent;

type ChurchDetailProps = { event: ChurchEvent; onClose: () => void };

export function ChurchDetail({
  event,
  onClose,
}: ChurchDetailProps): ReactElement {
  const years =
    event.end === undefined ? `${event.start}` : `${event.start}–${event.end}`;
  const churches = event.denominations.map((name) => denominationLabels[name]);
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
            href={citationUrl(event.source)}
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
