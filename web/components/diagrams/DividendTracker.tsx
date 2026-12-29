import type { DiagramProps } from ".";
import { Canvas, Flow, Mark, Node, Store, Zone } from "./parts";

/** One website does both jobs: the daily fetch, and the pages that only read. */
export function DividendTrackerDiagram({ titles, label }: DiagramProps) {
  return (
    <Canvas height={478} label={label}>
      <Zone x={1} y={76} w={358} h={322} title="The server" />
      <Zone x={150} y={106} w={197} h={280} title="Website" filled />

      <Node x={172} y={1} w={160} title="Market data" sub="Massive API" step={2} />
      <Flow d="M252 49V136" step={2} />
      <Node x={17} y={136} w={92} title="Timer" sub="7:00 AM" step={1} />
      <Flow d="M109 160H172" step={1} />
      <Node x={172} y={136} w={160} title="Daily fetch" sub="two calls" />
      <Flow d="M252 184V222" step={3} />
      <Store x={172} y={222} w={160} title="Database" sub="Postgres" step={3} />
      <Flow d="M252 282V324" step={4} />
      <Node x={172} y={324} w={160} title="Pages" sub="Next.js" step={4} />
      <Flow d="M252 372V429" />
      <Node x={172} y={429} w={160} title="Visitors" sub="sample portfolio" />
      <Flow d="M172 348H70V429" step={5} />
      <Node x={1} y={429} w={138} title="Owner" sub="Google sign-in" step={5} />

      <Mark n={1} x={140} y={160} title={titles[0]} />
      <Mark n={2} x={252} y={90} title={titles[1]} />
      <Mark n={3} x={332} y={222} title={titles[2]} />
      <Mark n={4} x={332} y={324} title={titles[3]} />
      <Mark n={5} x={70} y={376} title={titles[4]} />
    </Canvas>
  );
}
