import { driver } from "../../lib/neo4j";

export async function GET() {
  const session = driver.session();

  try {
    const result = await session.run("RETURN 1 AS result");

    return Response.json({
      success: true,
      message: "Connected to CognoDB successfully!",
      result: result.records[0].get("result"),
    });
  } catch (error) {
    console.error("CognoDB connection error:", error);

    return Response.json(
      {
        success: false,
        message: "Could not connect to CognoDB",
      },
      { status: 500 }
    );
  } finally {
    await session.close();
  }
}
