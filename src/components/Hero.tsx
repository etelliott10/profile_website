import { Box, Container, Flex, Heading, Text, Button, Badge } from "@radix-ui/themes";
import Image from "next/image";

export default function Hero() {
  return (
    <Box
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 80,
      }}
    >
      {/* Background glow */}
      <Box
        style={{
          position: "absolute",
          top: "10%",
          right: "-10%",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, var(--indigo-a3) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <Box
        style={{
          position: "absolute",
          bottom: "10%",
          left: "-5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, var(--violet-a3) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <Container size="4" style={{ position: "relative", zIndex: 1 }}>
        <Flex
          align="center"
          justify="between"
          gap="8"
          px="4"
          className="hero-layout"
        >
          {/* Text side */}
          <Box style={{ flex: 1, maxWidth: 620 }} className="hero-text">
            <Flex align="center" gap="2" mb="4">
              <Badge color="green" variant="soft" radius="full" size="2">
                <Box
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "var(--green-9)",
                    animation: "pulse 2s ease infinite",
                  }}
                />
                Open to opportunities
              </Badge>
            </Flex>

            <Text
              size="4"
              style={{ color: "var(--gray-10)", fontWeight: 500, display: "block" }}
              mb="2"
            >
              Hi, I&apos;m
            </Text>

            <Heading
              size="9"
              mb="3"
              style={{
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                fontSize: "clamp(2.8rem, 6vw, 5rem)",
              }}
            >
              Elijah Elliott
            </Heading>

            <Text
              size="5"
              className="gradient-text"
              style={{ fontWeight: 700, display: "block", marginBottom: 16 }}
            >
              Fullstack Engineer
            </Text>

            <Text
              size="4"
              style={{
                color: "var(--gray-11)",
                lineHeight: 1.65,
                display: "block",
                maxWidth: 520,
                marginBottom: 36,
              }}
            >
              I build fast. I ship clean. From the Python API to the React UI —
              I own the full stack and leave every layer better than I found it.
            </Text>

            <Flex gap="3" align="center" className="hero-actions" wrap="wrap">
              <Button size="3" asChild>
                <a href="#projects">View My Work</a>
              </Button>
              <Button size="3" variant="outline" asChild>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ marginRight: 4 }}
                  >
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                  </svg>
                  Download Resume
                </a>
              </Button>
              <Button size="3" variant="ghost" asChild>
                <a
                  href="https://github.com/etelliott10"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    style={{ marginRight: 4 }}
                  >
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </Button>
            </Flex>

            {/* Tech stack pills */}
            <Flex gap="2" mt="6" wrap="wrap" className="hero-actions">
              {["Python", "TypeScript", "React", "Next.js", "FastAPI"].map(
                (tech) => (
                  <Badge
                    key={tech}
                    variant="surface"
                    color="gray"
                    radius="full"
                    size="1"
                  >
                    {tech}
                  </Badge>
                )
              )}
            </Flex>
          </Box>

          {/* Photo side */}
          <Box
            style={{ flexShrink: 0 }}
            display={{ initial: "block", xs: "block" }}
          >
            <div className="photo-ring">
              <Image
                src="/headshot.jpg"
                alt="Elijah Elliott"
                width={280}
                height={280}
                priority
                style={{
                  borderRadius: "50%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </Box>
        </Flex>

        {/* Scroll indicator */}
        <Flex justify="center" mt="8">
          <a href="#about" aria-label="Scroll down">
            <Box
              style={{
                animation: "bounce 2s ease infinite",
                color: "var(--gray-9)",
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </Box>
          </a>
        </Flex>
      </Container>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
      `}</style>
    </Box>
  );
}
