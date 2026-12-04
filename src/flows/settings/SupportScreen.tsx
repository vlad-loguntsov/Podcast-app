import { EnvelopeSimpleIcon } from "@phosphor-icons/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AppScreen } from "@/shared/ui/AppScreen";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { Heading, Text } from "@/shared/ui/typography";
import { SettingsGroup } from "./SettingsGroup";
import { SettingsLinkRow } from "./SettingsLinkRow";
import { useSupportScreen } from "./useSupportScreen";
import { useSupportScreenData } from "./useSupportScreenData";

export default function SupportScreen() {
  const data = useSupportScreenData();
  const ui = useSupportScreen({ nowPlaying: data.nowPlaying });

  return (
    <AppScreen
      miniPlayer={
        <MiniPlayer
          episode={ui.mini.episode}
          playing={ui.mini.playing}
          progress={ui.mini.progress}
          onToggle={ui.mini.onToggle}
        />
      }
    >
      <ScreenHeader title="Support" onBack={ui.goBack} sticky />
      <div className="flex flex-col gap-6 px-4 pt-2">
        <div className="flex flex-col gap-2">
          <SettingsGroup>
            <SettingsLinkRow
              icon={EnvelopeSimpleIcon}
              label={data.email}
              href={`mailto:${data.email}`}
            />
          </SettingsGroup>
          <Text variant="small" className="px-3.5">
            Write to us from your mail app. We usually reply within two working
            days.
          </Text>
        </div>
        <section className="flex flex-col gap-2">
          <Heading level={3} as="h2" className="px-1 text-content-foreground">
            Common questions
          </Heading>
          <Accordion type="single" collapsible variant="card">
            {data.faq.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className="py-4 hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>
    </AppScreen>
  );
}
