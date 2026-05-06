import { Box, Container, Flex, Heading, Text, Card, Badge, Button } from "@radix-ui/themes";
import { getGitHubRepos } from "@/lib/github";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "indigo",
  JavaScript: "yellow",
  Python: "blue",
  CSS: "pink",
  HTML: "orange",
  Shell: "teal",
};

function LanguageDot({ lang }: { lang: string }) {
  const color = LANGUAGE_COLORS[lang] || "gray";
  return (
    <Flex align="center" gap="1">
      <Box
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: `var(--${color}-9)`,
          flexShrink: 0,
        }}
      />
      <Text size="1" style={{ color: "var(--gray-10)" }}>
        {lang}
      </Text>
    </Flex>
  );
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export default async function Projects() {
  const repos = await getGitHubRepos();

  return (
    <Box id="projects" py="9">
      <Container size="4">
        <Flex direction="column" gap="8" px="4">
          <Flex justify="between" align="end" wrap="wrap" gap="4">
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
                Projects
              </Text>
              <Heading size="7" style={{ letterSpacing: "-0.02em" }}>
                Things I&apos;ve built.
              </Heading>
              <Text size="3" style={{ color: "var(--gray-10)", maxWidth: 480 }}>
                A live pull from GitHub — updated automatically.
              </Text>
            </Flex>
            <Button variant="outline" asChild>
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
                  style={{ marginRight: 6 }}
                >
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                View all on GitHub
              </a>
            </Button>
          </Flex>

          {repos.length === 0 ? (
            <Card variant="surface" style={{ padding: 40, textAlign: "center" }}>
              <Text style={{ color: "var(--gray-10)" }}>
                No public repositories found.
              </Text>
            </Card>
          ) : (
            <Box
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: 16,
              }}
            >
              {repos.map((repo) => (
                <Card
                  key={repo.id}
                  variant="surface"
                  className="project-card"
                  style={{ padding: "20px 20px 16px" }}
                >
                  <Flex direction="column" style={{ flex: 1 }} gap="2">
                    <Flex justify="between" align="start">
                      <Flex align="center" gap="2">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="var(--gray-9)"
                          strokeWidth="2"
                        >
                          <path d="M3 7l9-4 9 4v10l-9 4-9-4V7z" />
                          <path d="M12 3v18M3 7l9 4 9-4" />
                        </svg>
                        <Text
                          size="3"
                          weight="bold"
                          style={{
                            color: "var(--indigo-11)",
                            fontFamily: "var(--font-geist-mono)",
                          }}
                        >
                          {repo.name}
                        </Text>
                      </Flex>
                      {repo.stargazers_count > 0 && (
                        <Flex
                          align="center"
                          gap="1"
                          style={{ color: "var(--yellow-10)" }}
                        >
                          <StarIcon />
                          <Text size="1" style={{ color: "var(--gray-9)" }}>
                            {repo.stargazers_count}
                          </Text>
                        </Flex>
                      )}
                    </Flex>

                    <Text
                      size="2"
                      style={{
                        color: "var(--gray-10)",
                        lineHeight: 1.6,
                        flex: 1,
                        minHeight: 40,
                      }}
                    >
                      {repo.description || "No description provided."}
                    </Text>

                    {repo.topics && repo.topics.length > 0 && (
                      <Flex gap="1" wrap="wrap">
                        {repo.topics.slice(0, 4).map((topic) => (
                          <Badge
                            key={topic}
                            variant="soft"
                            color="indigo"
                            size="1"
                            radius="full"
                          >
                            {topic}
                          </Badge>
                        ))}
                      </Flex>
                    )}

                    <Box
                      style={{
                        borderTop: "1px solid var(--gray-a4)",
                        paddingTop: 12,
                        marginTop: 4,
                      }}
                    >
                      <Flex justify="between" align="center">
                        {repo.language ? (
                          <LanguageDot lang={repo.language} />
                        ) : (
                          <Box />
                        )}
                        <Flex gap="2">
                          {repo.homepage && (
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: "var(--gray-9)" }}
                              title="Live site"
                            >
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                              </svg>
                            </a>
                          )}
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: "var(--gray-9)" }}
                            title="GitHub"
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                            </svg>
                          </a>
                        </Flex>
                      </Flex>
                    </Box>
                  </Flex>
                </Card>
              ))}
            </Box>
          )}
        </Flex>
      </Container>
    </Box>
  );
}
