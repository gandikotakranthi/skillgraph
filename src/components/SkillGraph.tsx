"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const ForceGraph2D = dynamic(
  () => import("react-force-graph-2d").then((mod) => mod.default),
  {
    ssr: false,
  }
);

type Node = {
  id: string;
  name: string;
};

type Link = {
  source: string | Node;
  target: string | Node;
  relationship: string;
};

type SkillGraphProps = {
  nodes: Node[];
  links: Link[];
};

export default function SkillGraph({
  nodes,
  links,
}: SkillGraphProps) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const connectedSkills = selectedSkill
    ? links
        .filter((link) => {
          const source =
            typeof link.source === "string"
              ? link.source
              : link.source.id;

          const target =
            typeof link.target === "string"
              ? link.target
              : link.target.id;

          return source === selectedSkill || target === selectedSkill;
        })
        .map((link) => {
          const source =
            typeof link.source === "string"
              ? link.source
              : link.source.id;

          const target =
            typeof link.target === "string"
              ? link.target
              : link.target.id;

          return source === selectedSkill ? target : source;
        })
    : [];

  return (
    <div>
      <div className="mb-4 rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-4">
        {selectedSkill ? (
          <>
            <p className="text-lg font-medium">
              Selected Skill:{" "}
              <span className="text-cyan-400">{selectedSkill}</span>
            </p>

            <div className="mt-3">
              <p className="mb-2 text-sm text-zinc-400">
                Connected Skills:
              </p>

              {connectedSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {connectedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-zinc-800 px-3 py-2 text-sm"
                    >
                      → {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-500">
                  No connected skills.
                </p>
              )}
            </div>
          </>
        ) : (
          <p className="text-zinc-400">
            Click a skill node to select it.
          </p>
        )}
      </div>

      <div className="h-[600px] w-full rounded-2xl border border-zinc-800 bg-zinc-950">
        <ForceGraph2D
          width={900}
          height={600}
          graphData={{
            nodes,
            links,
          }}
          onNodeClick={(node: any) => {
            setSelectedSkill(node.name);
          }}
          nodeLabel="name"
          nodeAutoColorBy="id"
          linkLabel="relationship"
          linkDirectionalArrowLength={8}
          linkDirectionalArrowRelPos={1}
          linkWidth={2}
          linkColor={() => "#71717a"}
          nodeRelSize={8}
          nodeCanvasObject={(node: any, ctx, globalScale) => {
            const label = node.name;
            const fontSize = Math.max(12 / globalScale, 3);

            ctx.font = `${fontSize}px Sans-Serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.beginPath();
            ctx.arc(node.x, node.y, 6, 0, 2 * Math.PI);
            ctx.fillStyle = "#22d3ee";
            ctx.fill();

            ctx.fillStyle = "#ffffff";
            ctx.fillText(label, node.x, node.y + 14);
          }}
        />
      </div>
    </div>
  );
}