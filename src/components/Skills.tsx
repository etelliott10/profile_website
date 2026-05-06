import { Box, Container, Flex, Heading, Text, Card, Badge } from "@radix-ui/themes";

const SKILL_GROUPS = [
  {
    category: "Languages",
    color: "indigo" as const,
    icon: "{ }",
    skills: ["Python", "TypeScript", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks & Libraries",
    color: "violet" as const,
    icon: "⚛",
    skills: ["React", "Next.js", "FastAPI", "Node.js", "Tailwind CSS"],
  },
  {
    category: "Data & Cloud",
    color: "cyan" as const,
    icon: "☁",
    skills: ["PostgreSQL", "SQLite", "AWS", "SQL Query Optimization", "Data Modeling"],
  },
  {
    category: "Architecture",
    color: "teal" as const,
    icon: "🏗",
    skills: ["RESTful APIs", "Scalable Code Patterns", "Performance Optimization"],
  },
  {
    category: "Tools & Workflows",
    color: "orange" as const,
    icon: "🛠",
    skills: ["Git", "CI/CD", "Code Reviews", "Remote Collaboration", "Open-Source"],
  },
];

export default function Skills() {
  return (
    <Box id="skills" py="9">
      <Container size="4">
        <Flex direction="column" gap="8" px="4">
          <Flex direction="column" gap="2">
            <Text
              size="2"
              weight="bold"
              style={{
                color: "var(--indigo-10)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontFamily: "var(--font-geist-mono)",
              }}
            >
              Technical Skills
            </Text>
            <Heading size="7" style={{ letterSpacing: "-0.02em" }}>
              What I work with.
            </Heading>
            <Text size="3" style={{ color: "var(--gray-10)", maxWidth: 480 }}>
              A practical set of tools I use to ship real products — not just a
              list of things I&apos;ve heard of.
            </Text>
          </Flex>

          <Box
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 16,
            }}
          >
            {SKILL_GROUPS.map(({ category, color, icon, skills }) => (
              <Card
                key={category}
                variant="surface"
                style={{ padding: "20px 20px 24px" }}
              >
                <Flex align="center" gap="2" mb="4">
                  <Box
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "var(--radius-2)",
                      background: `var(--${color}-a3)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 16,
                      fontFamily: "var(--font-geist-mono)",
                      color: `var(--${color}-11)`,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {icon}
                  </Box>
                  <Text
                    size="3"
                    weight="bold"
                    style={{ color: "var(--gray-12)" }}
                  >
                    {category}
                  </Text>
                </Flex>
                <Flex gap="2" wrap="wrap">
                  {skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                      <Badge
                        variant="soft"
                        color={color}
                        size="2"
                        radius="full"
                      >
                        {skill}
                      </Badge>
                    </span>
                  ))}
                </Flex>
              </Card>
            ))}
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
