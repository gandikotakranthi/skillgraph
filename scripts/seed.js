require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local"),
});

const neo4j = require("neo4j-driver");

const uri = process.env.COGNODB_URI;
const username = process.env.COGNODB_USERNAME;
const password = process.env.COGNODB_PASSWORD;

const driver = neo4j.driver(
  uri,
  neo4j.auth.basic(username, password)
);

async function seed() {
  const session = driver.session();

  try {
    await session.run(`
      MATCH (n)
      DETACH DELETE n
    `);

    await session.run(`
      // Skills
      CREATE (python:Skill {name: "Python"})
      CREATE (sql:Skill {name: "SQL"})
      CREATE (javascript:Skill {name: "JavaScript"})
      CREATE (react:Skill {name: "React"})
      CREATE (nextjs:Skill {name: "Next.js"})
      CREATE (neo4j:Skill {name: "Neo4j"})
      CREATE (typescript:Skill {name: "TypeScript"})
      CREATE (git:Skill {name: "Git"})

      // Roles
      CREATE (dataAnalyst:Role {
        name: "Data Analyst"
      })

      CREATE (fullStack:Role {
        name: "Full Stack Developer"
      })

      CREATE (backend:Role {
        name: "Backend Developer"
      })

      // Resources
      CREATE (pythonCourse:Resource {
        name: "Python Fundamentals"
      })

      CREATE (sqlCourse:Resource {
        name: "SQL for Data Analysis"
      })

      CREATE (reactCourse:Resource {
        name: "React Development"
      })

      CREATE (neo4jCourse:Resource {
        name: "Neo4j Graph Database"
      })

      // Skill relationships
      CREATE (python)-[:RELATED_TO]->(sql)
      CREATE (javascript)-[:RELATED_TO]->(react)
      CREATE (react)-[:RELATED_TO]->(nextjs)
      CREATE (nextjs)-[:RELATED_TO]->(typescript)
      CREATE (python)-[:RELATED_TO]->(neo4j)
      CREATE (javascript)-[:RELATED_TO]->(typescript)

      // Role requirements
      CREATE (dataAnalyst)-[:REQUIRES]->(python)
      CREATE (dataAnalyst)-[:REQUIRES]->(sql)

      CREATE (fullStack)-[:REQUIRES]->(javascript)
      CREATE (fullStack)-[:REQUIRES]->(react)
      CREATE (fullStack)-[:REQUIRES]->(nextjs)
      CREATE (fullStack)-[:REQUIRES]->(typescript)
      CREATE (fullStack)-[:REQUIRES]->(git)

      CREATE (backend)-[:REQUIRES]->(python)
      CREATE (backend)-[:REQUIRES]->(sql)
      CREATE (backend)-[:REQUIRES]->(neo4j)
      CREATE (backend)-[:REQUIRES]->(git)

      // Learning resources
      CREATE (pythonCourse)-[:TEACHES]->(python)
      CREATE (sqlCourse)-[:TEACHES]->(sql)
      CREATE (reactCourse)-[:TEACHES]->(react)
      CREATE (neo4jCourse)-[:TEACHES]->(neo4j)

      // Prerequisites
      CREATE (nextjs)-[:PREREQUISITE]->(javascript)
      CREATE (react)-[:PREREQUISITE]->(javascript)
      CREATE (neo4j)-[:PREREQUISITE]->(sql)
    `);

    console.log("SkillGraph seed data inserted successfully!");
  } catch (error) {
    console.error("Seed error:", error);
  } finally {
    await session.close();
    await driver.close();
  }
}

seed();