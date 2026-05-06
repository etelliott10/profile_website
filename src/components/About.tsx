import { Box, Container, Flex, Heading, Text, Card, Badge } from "@radix-ui/themes";

const HIGHLIGHTS = [
  {
    value: "1+",
    label: "Year leading eng",
    icon: "🚀",
  },
  {
    value: "B.S.",
    label: "Software Engineering, BYUI",
    icon: "🎓",
  },
  {
    value: "OSS",
    label: "Active open-source contributor",
    icon: "⚡",
  },
  {
    value: "Remote",
    label: "Async-first, distributed teams",
    icon: "🌎",
  },
];

export default function About() {
  return (
    <Box
      id="about"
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
              About me
            </Text>
            <Heading size="7" style={{ letterSpacing: "-0.02em" }}>
              Engineer, founder, lacrosse coach.
            </Heading>
          </Flex>

          <Flex gap="8" align="start" wrap="wrap">
            <Box style={{ flex: "1 1 340px", maxWidth: 560 }}>
              <Text
                size="4"
                style={{ color: "var(--gray-11)", lineHeight: 1.75 }}
                as="p"
              >
                I&apos;m a fullstack engineer currently leading engineering at{" "}
                <Text weight="bold" style={{ color: "var(--gray-12)" }}>
                  Lotly, Inc.
                </Text>
                , where I design and ship features across Python/FastAPI backends
                and React/TypeScript frontends. I graduated with a B.S. in
                Software Engineering from BYU-Idaho in 2025 and have been
                building production systems ever since.
              </Text>
              <Text
                size="4"
                style={{
                  color: "var(--gray-11)",
                  lineHeight: 1.75,
                  marginTop: 16,
                }}
                as="p"
              >
                Beyond engineering, I founded{" "}
                <a
                  href="https://recyclelacrosse.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--indigo-11)",
                    textDecoration: "underline",
                    textUnderlineOffset: 3,
                  }}
                >
                  Recycle Lacrosse
                </a>
                , a community initiative that gives gear to players who need it.
                I also coach high school lacrosse — applying the same mindset of
                clear communication and measurable improvement that I bring to
                code.
              </Text>
              <Flex gap="2" mt="4" wrap="wrap">
                <Badge variant="soft" color="indigo">Open to work</Badge>
                <Badge variant="soft" color="gray">Remote or hybrid</Badge>
                <Badge variant="soft" color="gray">Pleasant Grove, UT</Badge>
              </Flex>
            </Box>

            {/* Highlight cards */}
            <Flex
              gap="3"
              wrap="wrap"
              style={{ flex: "1 1 260px" }}
            >
              {HIGHLIGHTS.map(({ value, label, icon }) => (
                <Card
                  key={label}
                  variant="surface"
                  style={{
                    minWidth: 140,
                    flex: "1 1 140px",
                    padding: "20px 16px",
                    textAlign: "center",
                  }}
                >
                  <Text size="5" style={{ display: "block", marginBottom: 4 }}>
                    {icon}
                  </Text>
                  <Text
                    size="7"
                    weight="bold"
                    style={{
                      display: "block",
                      color: "var(--indigo-11)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {value}
                  </Text>
                  <Text
                    size="1"
                    style={{ color: "var(--gray-10)", display: "block", marginTop: 4 }}
                  >
                    {label}
                  </Text>
                </Card>
              ))}
            </Flex>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}
