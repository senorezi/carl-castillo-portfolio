import type { DiagramProps } from ".";
import { Canvas, Flow, Mark, Node, Store, Zone } from "./parts";

/** Two accounts on one server; only the public database is between them. */
export function PastDiscountsDiagram({ titles, label }: DiagramProps) {
  return (
    <Canvas height={650} label={label}>
      <Zone x={1} y={76} w={358} h={494} title="The server" />
      <Zone x={13} y={106} w={334} h={280} title="Scraper’s account" filled />
      <Zone x={13} y={480} w={334} h={78} title="Website’s account" filled />

      <Node x={172} y={1} w={160} title="Gmail" sub="read-only" step={2} />
      <Flow d="M252 49V140" step={2} />
      <Node x={27} y={140} w={92} title="Timer" sub="6:00 AM" step={1} />
      <Flow d="M119 164H172" step={1} />
      <Node x={172} y={140} w={160} title="Scraper" sub="fixed rules" step={3} />
      <Flow d="M252 188V226" step={4} />
      <Store x={172} y={226} w={160} title="Private database" sub="full emails" step={4} />
      <Flow d="M252 286V324" step={5} />
      <Node x={172} y={324} w={160} title="Publish" sub="removes details" step={5} />
      <Flow d="M252 372V404" />
      <Store x={172} y={404} w={160} title="Public database" sub="redacted" />
      <Flow d="M252 464V496" step={6} />
      <Node x={172} y={496} w={160} title="Website" sub="Next.js" step={6} />
      <Flow d="M252 544V601" />
      <Node x={172} y={601} w={160} title="Visitors" sub="through Cloudflare" />

      <Mark n={1} x={143} y={164} title={titles[0]} />
      <Mark n={2} x={252} y={90} title={titles[1]} />
      <Mark n={3} x={332} y={140} title={titles[2]} />
      <Mark n={4} x={332} y={226} title={titles[3]} />
      <Mark n={5} x={332} y={324} title={titles[4]} />
      <Mark n={6} x={332} y={496} title={titles[5]} />
    </Canvas>
  );
}
