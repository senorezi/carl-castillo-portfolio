import type { DiagramProps } from ".";
import { Canvas, Flow, Mark, Node, Store, Zone } from "./parts";
import styles from "./diagrams.module.css";

/** The workers never call each other: each one reads and writes Postgres. */
export function JobTrackerDiagram({ titles, label }: DiagramProps) {
  return (
    <Canvas height={614} label={label}>
      <Zone x={1} y={76} w={358} h={458} title="The server" dashed />

      <Node x={188} y={1} w={144} title="Career sites" step={2} />
      <Flow d="M260 49V196" step={2} />
      <Node x={17} y={106} w={110} title="Timer" sub="7:30 AM" step={1} dashed />
      <Flow d="M72 154V196" step={1} dashed />

      <Store x={17} y={196} w={110} h={326} title="Postgres" sub="queue, run log," step={5}>
        <text x={72} y={396} className={styles.sub}>
          jobs
        </text>
      </Store>
      <Node x={188} y={196} w={144} title="Extract" sub="fetch every page" step={2} />
      <Flow d="M127 220H188" step={2} both />
      <Node x={188} y={282} w={144} title="Transform" sub="parse and count" step={3} />
      <Flow d="M127 306H188" step={3} both />
      <Node x={188} y={368} w={144} title="Load" sub="compare" step={4} />
      <Flow d="M127 392H188" step={4} both />
      <Node x={188} y={466} w={144} title="Website" sub="Next.js" step={6} dashed />
      <Flow d="M127 490H188" step={6} dashed />
      <Flow d="M260 514V565" dashed />
      <Node x={188} y={565} w={144} title="Visitors" />

      <Mark n={1} x={127} y={106} title={titles[0]} />
      <Mark n={2} x={332} y={196} title={titles[1]} />
      <Mark n={3} x={332} y={282} title={titles[2]} />
      <Mark n={4} x={332} y={368} title={titles[3]} />
      <Mark n={5} x={72} y={450} title={titles[4]} />
      <Mark n={6} x={332} y={466} title={titles[5]} />
    </Canvas>
  );
}
