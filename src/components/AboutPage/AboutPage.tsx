import { Box, Heading, Text, Link, VStack, Divider, SimpleGrid, LinkBox, LinkOverlay, Flex, Icon } from "@chakra-ui/react";
import { CheckCircleIcon, InfoIcon } from "@chakra-ui/icons";
import { MdArrowForward, MdOpenInNew } from "react-icons/md";
import { Link as RouterLink } from "react-router-dom";
import config from "../../config.json";

const PRIMARY = "#005587";
const SECTION_SPACING = "18px";
// Header (67px) + footer (48px) + top/bottom padding of the page (28px + 20px)
const CHROME_HEIGHT = 163;
// Upper limit, so the sections do not drift apart on very tall screens
const MAX_CONTENT_HEIGHT = 900;

const benefits = [
    { title: "Modularität:", text: "Flexible Kombination und Wiederverwendung." },
    { title: "Einfache Integration:", text: "Bereitstellung als ZIP-/JAR-Dateien." },
    { title: "Zentrale Verwaltung:", text: "Einfaches Update und Wartung." },
    { title: "Open Source:", text: "Anpassungen durch die Community möglich." }
];

const JumpLinks = () => (
    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} w="100%">
        {config.WelcomePage.links.map((link) => {
            const external = "isExternal" in link && link.isExternal;
            return (
                <LinkBox
                    key={link.link}
                    as="article"
                    px={5}
                    py={4}
                    border="1px solid"
                    borderColor="gray.200"
                    borderRadius="md"
                    transition="all 0.15s"
                    _hover={{ borderColor: PRIMARY, boxShadow: "md" }}
                >
                    <Flex justifyContent="space-between" alignItems="center">
                        <Heading size="sm" color={PRIMARY}>
                            {external ? (
                                <LinkOverlay href={link.link} isExternal>{link.text}</LinkOverlay>
                            ) : (
                                <LinkOverlay as={RouterLink} to={link.link}>{link.text}</LinkOverlay>
                            )}
                        </Heading>
                        <Icon as={external ? MdOpenInNew : MdArrowForward} color={PRIMARY} boxSize={external ? 4 : 5} />
                    </Flex>
                    <Text mt={2} fontSize="sm" color="gray.600">{link.description}</Text>
                </LinkBox>
            );
        })}
    </SimpleGrid>
);

export const AboutPage = () => {
    return (
        <Box className="page-content__container" maxW="960px" mx="auto" pt={7} pb={5} px={6}>
            {/* Fills the visible height between header and footer (capped), the free space is spread between the sections */}
            <VStack align="start" spacing={SECTION_SPACING} justify="space-between" minH={`min(calc(100vh - ${CHROME_HEIGHT}px), ${MAX_CONTENT_HEIGHT}px)`}>
                <VStack align="start" spacing={SECTION_SPACING}>
                    <Heading as="h1" size="md" color={PRIMARY}>Was sind die con terra Community map.apps Bundles?</Heading>
                    <Text>
                        Die <b>con terra Community map.apps Bundles</b> sind eine Sammlung modularer Erweiterungen für die Plattform <b>map.apps</b> der
                        con terra, die Entwickler:innen und Anwender:innen helfen, GIS-Anwendungen effizienter zu gestalten und individuell anzupassen.
                        Sie dienen dazu, den Funktionsumfang von Anwendungen zu erweitern oder bestimmte Aufgaben zu vereinfachen.
                        Die Bundles sind modular aufgebaut, was eine flexible Kombination und Wiederverwendung ermöglicht.
                    </Text>
                    <Text>
                        Entwickelt werden die Bundles gemeinsam mit der Community. Eine Übersicht über die Bundles ist in
                        der <Link as={RouterLink} to="/overview" color={PRIMARY} textDecoration="underline">Bundle-Übersicht</Link> verfügbar.
                        Die dazugehörigen Entwicklungsprojekte finden Sie auf
                        der <Link href="https://github.com/conterra" color={PRIMARY} textDecoration="underline" isExternal>GitHub-Seite der con terra</Link>.
                    </Text>
                </VStack>

                <JumpLinks />

                <Divider />
                <VStack align="start" spacing={SECTION_SPACING} w="100%">
                    <Heading as="h2" size="md" color={PRIMARY}>Vorteile der Nutzung</Heading>
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacingX={6} spacingY={3} w="100%">
                        {benefits.map((benefit) => (
                            <Flex key={benefit.title} gap={2} alignItems="flex-start">
                                <CheckCircleIcon color="green.400" mt={1} />
                                <Box>
                                    <Text fontWeight="bold">{benefit.title}</Text>
                                    <Text>{benefit.text}</Text>
                                </Box>
                            </Flex>
                        ))}
                    </SimpleGrid>
                </VStack>

                <Divider />
                <VStack align="start" spacing={SECTION_SPACING} w="100%">
                    <Heading as="h2" size="md" color={PRIMARY}>Einstieg und Beteiligung</Heading>
                    <Text>
                        Für Entwickler:innen bietet das
                        Projekt <Link href="https://github.com/conterra/mapapps-4-developers" color={PRIMARY} textDecoration="underline" isExternal>mapapps-4-developers</Link> einen
                        Einstiegspunkt zum Erstellen eigener Bundles und Themes. Dort finden Sie einige Beispiele für gängige Aufgaben.
                        Gerne können Sie sich auch über Issues und mit Ideen beteiligen. Nutzen Sie dazu das GitHub-Issue-Feature oder treten Sie
                        per <Link href="mailto:developernetwork@conterra.de" color={PRIMARY} textDecoration="underline">Mail</Link> mit uns in Kontakt.
                    </Text>
                    <Flex bg="gray.50" borderRadius="md" px={4} py={3} w="100%" gap={3} alignItems="flex-start">
                        <InfoIcon color={PRIMARY} mt={1} />
                        <Text>
                            Da die con terra Community map.apps Bundles durch die Community entwickelt werden, besteht bei Fehlern kein Anspruch auf Standard-Support.
                            Wir unterstützen Sie jedoch gerne bei der Nutzung und Integration der Bundles in Ihre Anwendungen.
                        </Text>
                    </Flex>
                </VStack>
            </VStack>
        </Box>
    );
}
