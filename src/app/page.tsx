"use client";

import { useEffect, useState } from "react";
import SkillGraph from "@/components/SkillGraph";

type Skill = {
  name: string;
};

type Relationship = {
  from: string;
  relationship: string;
  to: string;
};

type GraphNode = {
  id: string;
  name: string;
};

type GraphLink = {
  source: string;
  target: string;
  relationship: string;
};

export default function Home() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [relationships, setRelationships] = useState<Relationship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [skillsResponse, relationshipsResponse] = await Promise.all([
          fetch("/api/skills"),
          fetch("/api/relationships"),
        ]);

        const skillsData = await skillsResponse.json();
        const relationshipsData = await relationshipsResponse.json();

        setSkills(skillsData.skills || []);
        setRelationships(relationshipsData.relationships || []);
      } catch (error) {
        console.error("Failed to load SkillGraph data:", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const nodes: GraphNode[] = skills.map((skill) => ({
    id: skill.name,
    name: skill.name,
  }));

  const links: GraphLink[] = relationships.map((item) => ({
    source: item.from,
    target: item.to,
    relationship: item.relationship,
  }));

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-cyan-400">
            SkillGraph
          </p>

          <h1 className="text-4xl font-bold">
            Explore Your Skill Graph
          </h1>

          <p className="mt-3 text-zinc-400">
            Explore skills and the relationships between them.
          </p>
        </header>

        {loading ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
            Loading SkillGraph...
          </div>
        ) : (
          <>
            <SkillGraph nodes={nodes} links={links} />

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl border border-zinc-800 bg-zinc-900 p-4"
                >
                  <p className="font-medium">{skill.name}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}