import { Box, Container, Flex, Text } from "@radix-ui/themes";

export default function Footer() {
  return (
    <Box
      py="5"
      style={{
        borderTop: "1px solid var(--gray-a4)",
        background: "var(--color-background)",
      }}
    >
      <Container size="4">
        <Flex justify="between" align="center" px="4" wrap="wrap" gap="3">
          <Text
            size="2"
            style={{
              color: "var(--gray-9)",
              fontFamily: "var(--font-geist-mono)",
              letterSpacing: "-0.01em",
            }}
          >
            ee.
          </Text>
          <Text size="2" style={{ color: "var(--gray-9)" }}>
            Elijah Elliott · Built with Next.js + Radix
          </Text>
          <Flex gap="4">
            <a href="mailto:elliott.t.elijah@gmail.com" className="footer-link">
              <Text size="2">Email</Text>
            </a>
            <a
              href="https://github.com/etelliott10"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <Text size="2">GitHub</Text>
            </a>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}
