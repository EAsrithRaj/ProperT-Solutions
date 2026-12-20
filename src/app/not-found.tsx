import { BuildingDrawing } from "@/components/BuildingDrawing";
import { Action } from "@/components/Editorial";

export default function MissingPage() {
  return (
    <section className="wrap section-space split-feature missing-page">
      <div>
        <p className="label eyebrow">404 · Page unavailable</p>
        <h1>
          We couldn’t find <em>that page.</em>
        </h1>
        <div className="actions">
          <Action href="/" solid>
            Back home
          </Action>
          <Action href="/properties/">Property guides</Action>
        </div>
      </div>
      <BuildingDrawing />
    </section>
  );
}
