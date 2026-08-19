import { driver } from "../../lib/neo4j";

export async function GET() {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (a:Skill)-[r:RELATED_TO]->(b:Skill)
      RETURN a.name AS from, type(r) AS relationship, b.name AS to
    `);

    const relationships = result.records.map((record) => ({
      from: record.get("from"),
      relationship: record.get("relationship"),
      to: record.get("to"),
    }));

    return Response.json({
      success: true,
      relationships,
    });
  } catch (error) {
    console.error("Relationship error:", error);

    return Response.json(
      {
        success: false,
        message: "Could not fetch relationships",
      },
      { status: 500 }
    );
  } finally {
    await session.close();
  }
}
