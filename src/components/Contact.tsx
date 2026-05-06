import { Box, Container, Flex, Heading, Text, Button, Card } from "@radix-ui/themes";

export default function Contact() {
  return (
    <Box
      id="contact"
      py="9"
      style={{
        background: "var(--gray-a2)",
        borderTop: "1px solid var(--gray-a4)",
      }}
    >
      <Container size="3">
        <Flex direction="column" align="center" gap="6" px="4">
          <Flex direction="column" align="center" gap="2" style={{ textAlign: "center" }}>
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
              Contact
            </Text>
            <Heading
              size="8"
              style={{ letterSpacing: "-0.03em", lineHeight: 1.1 }}
            >
              Let&apos;s build something great.
            </Heading>
            <Text
              size="4"
              style={{
                color: "var(--gray-10)",
                maxWidth: 480,
                lineHeight: 1.7,
              }}
            >
              I&apos;m open to fullstack engineering roles — remote or hybrid.
              If you&apos;re hiring or just want to talk shop, reach out.
            </Text>
          </Flex>

          <Card
            variant="surface"
            style={{
              width: "100%",
              maxWidth: 480,
              padding: "32px",
              background: "var(--color-panel-solid)",
            }}
          >
            <Flex direction="column" gap="4">
              <Flex gap="3" align="center">
                <Box
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "var(--radius-2)",
                    background: "var(--indigo-a3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--indigo-11)"
                    strokeWidth="2"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </Box>
                <Box>
                  <Text size="1" style={{ color: "var(--gray-9)", display: "block" }}>
                    Email
                  </Text>
                  <a
                    href="mailto:elliott.t.elijah@gmail.com"
                    style={{ color: "var(--indigo-11)", fontWeight: 600, fontSize: 15 }}
                  >
                    elliott.t.elijah@gmail.com
                  </a>
                </Box>
              </Flex>

              <Flex gap="3" align="center">
                <Box
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "var(--radius-2)",
                    background: "var(--gray-a3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="var(--gray-11)"
                  >
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                </Box>
                <Box>
                  <Text size="1" style={{ color: "var(--gray-9)", display: "block" }}>
                    GitHub
                  </Text>
                  <a
                    href="https://github.com/etelliott10"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--gray-12)", fontWeight: 600, fontSize: 15 }}
                  >
                    github.com/etelliott10
                  </a>
                </Box>
              </Flex>

              <Box
                style={{
                  borderTop: "1px solid var(--gray-a4)",
                  paddingTop: 20,
                  marginTop: 4,
                }}
              >
                <Button size="3" style={{ width: "100%" }} asChild>
                  <a href="mailto:elliott.t.elijah@gmail.com">
                    Send me an email
                  </a>
                </Button>
              </Box>
            </Flex>
          </Card>
        </Flex>
      </Container>
    </Box>
  );
}
