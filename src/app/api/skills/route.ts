import { driver } from "../../lib/neo4j";

export async function GET() {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (s:Skill)
      RETURN s.name AS name
      ORDER BY name
    `);

    const skills = result.records.map((record) => ({
      name: record.get("name"),
    }));

    return Response.json({
      success: true,
      skills,
    });
  } catch (error) {
    console.error("Skills API error:", error);

    return Response.json(
      {
        success: false,
        message: "Could not fetch skills",
      },
      { status: 500 }
    );
  } finally {
    await session.close();
  }
}
