import {
  Box,
  Container,
  Flex,
  Heading,
  Text,
  Card,
  Badge,
} from "@radix-ui/themes";

const EXPERIENCE = [
  {
    title: "Software Engineer & Team Lead",
    company: "Lotly, Inc.",
    period: "Jan 2025 – Present",
    type: "Full-time",
    color: "indigo" as const,
    bullets: [
      "Design and build fullstack features across Python/FastAPI and React/TypeScript, ensuring scalable and maintainable code patterns",
      "Lead code reviews to uphold software architecture standards and drive continuous improvement",
      "Independently identify performance bottlenecks and execute optimizations with minimal oversight in a fast-paced startup",
      "Collaborate with a distributed remote team, communicating technical findings and progress clearly",
      "Contribute to open-source workflows using Git, maintaining an active public GitHub profile",
    ],
    tags: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL"],
  },
  {
    title: "Founder",
    company: "Recycle Lacrosse",
    period: "Ongoing",
    type: "Side project",
    color: "teal" as const,
    bullets: [
      "Founded and independently operate a community initiative connecting donated lacrosse gear to players who need it",
      "Demonstrates ownership mindset, self-directed execution, and community-first thinking",
    ],
    tags: ["Entrepreneurship", "Community"],
    link: "https://recyclelacrosse.com",
  },
  {
    title: "High School Lacrosse Coach",
    company: "Self-directed",
    period: "2025 – Present",
    type: "Coaching",
    color: "orange" as const,
    bullets: [
      "Analyze team performance to identify strengths and areas for improvement, communicating insights clearly to athletes",
      "Manage team independently, setting measurable goals and executing improvement plans with accountability",
    ],
    tags: ["Leadership", "Communication", "Performance Analysis"],
  },
  {
    title: "Sales Representative",
    company: "Empower",
    period: "Summer 2022",
    type: "Contract",
    color: "violet" as const,
    bullets: [
      "Generated over $100,000 in individual revenue within a 4-month season through consultative, data-informed client engagement",
      "Demonstrated strong independent execution and results-driven mindset with minimal oversight",
    ],
    tags: ["Sales", "Data-driven", "Client Engagement"],
  },
];

export default function Experience() {
  return (
    <Box
      id="experience"
      py="9"
      style={{
        background: "var(--gray-a2)",
        borderTop: "1px solid var(--gray-a4)",
        borderBottom: "1px solid var(--gray-a4)",
      }}
    >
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
              Experience
            </Text>
            <Heading size="7" style={{ letterSpacing: "-0.02em" }}>
              Where I&apos;ve shipped.
            </Heading>
          </Flex>

          {/* Timeline */}
          <Box style={{ position: "relative" }}>
            {/* Vertical line */}
            <Box
              style={{
                position: "absolute",
                left: 19,
                top: 0,
                bottom: 0,
                width: 2,
                background:
                  "linear-gradient(to bottom, var(--indigo-6), var(--violet-6), transparent)",
                borderRadius: 1,
              }}
            />

            <Flex direction="column" gap="6" style={{ paddingLeft: 0 }}>
              {EXPERIENCE.map((job, i) => (
                <Flex key={i} gap="4" align="start">
                  {/* Dot */}
                  <Box
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: `var(--${job.color}-a3)`,
                      border: `2px solid var(--${job.color}-7)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      zIndex: 1,
                    }}
                  >
                    <Box
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: `var(--${job.color}-9)`,
                      }}
                    />
                  </Box>

                  {/* Card */}
                  <Card
                    variant="surface"
                    className="experience-card"
                    style={{ flex: 1, padding: "20px 24px" }}
                  >
                    <Flex
                      justify="between"
                      align="start"
                      wrap="wrap"
                      gap="2"
                      mb="3"
                    >
                      <Box>
                        <Flex align="center" gap="2" mb="1" wrap="wrap">
                          <Text
                            size="4"
                            weight="bold"
                            style={{ color: "var(--gray-12)" }}
                          >
                            {job.title}
                          </Text>
                          <Badge variant="soft" color={job.color} size="1">
                            {job.type}
                          </Badge>
                        </Flex>
                        <Flex align="center" gap="2">
                          {job.link ? (
                            <a
                              href={job.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                color: "var(--indigo-11)",
                                fontWeight: 600,
                                fontSize: 14,
                              }}
                            >
                              {job.company} ↗
                            </a>
                          ) : (
                            <Text
                              size="3"
                              weight="medium"
                              style={{ color: `var(--${job.color}-11)` }}
                            >
                              {job.company}
                            </Text>
                          )}
                        </Flex>
                      </Box>
                      <Text
                        size="2"
                        style={{
                          color: "var(--gray-9)",
                          fontFamily: "var(--font-geist-mono)",
                          flexShrink: 0,
                        }}
                      >
                        {job.period}
                      </Text>
                    </Flex>

                    <Box
                      mb="3"
                      style={{ paddingLeft: 0 }}
                      asChild
                    >
                      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {job.bullets.map((bullet, bi) => (
                          <li
                            key={bi}
                            style={{
                              display: "flex",
                              gap: 8,
                              marginBottom: 6,
                              alignItems: "flex-start",
                            }}
                          >
                            <Box
                              style={{
                                width: 5,
                                height: 5,
                                borderRadius: "50%",
                                background: `var(--${job.color}-9)`,
                                marginTop: 8,
                                flexShrink: 0,
                              }}
                            />
                            <Text
                              size="2"
                              style={{
                                color: "var(--gray-11)",
                                lineHeight: 1.65,
                              }}
                            >
                              {bullet}
                            </Text>
                          </li>
                        ))}
                      </ul>
                    </Box>

                    <Flex gap="2" wrap="wrap">
                      {job.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          color="gray"
                          size="1"
                          radius="full"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </Flex>
                  </Card>
                </Flex>
              ))}
            </Flex>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
