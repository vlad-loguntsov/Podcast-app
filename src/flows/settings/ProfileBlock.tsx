import { PencilSimpleIcon } from "@phosphor-icons/react";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/shared/ui/typography";
import { Monogram } from "@/shared/ui/Monogram";

/**
 * Profile at the top of Settings (E5-6): avatar (photo or initials), name and
 * email. The whole block is one button that opens the profile photo sheet.
 */
export function ProfileBlock({
  name,
  initials,
  email,
  avatar,
  onEditPhoto,
}: {
  name: string;
  initials: string;
  email: string;
  avatar?: string;
  onEditPhoto: () => void;
}) {
  return (
    <Button
      variant="plain"
      onClick={onEditPhoto}
      aria-label={`${name}, change profile photo`}
      size="card"
      className="w-full gap-4"
    >
      <Avatar className="size-16 after:hidden">
        {avatar && <AvatarImage src={avatar} alt="" className="object-cover" />}
        <AvatarFallback>
          <Monogram>{initials}</Monogram>
        </AvatarFallback>
        <AvatarBadge className="group-data-[size=default]/avatar:size-6 group-data-[size=default]/avatar:[&>svg]:size-3.5">
          <PencilSimpleIcon weight="fill" />
        </AvatarBadge>
      </Avatar>
      <span className="flex min-w-0 flex-col gap-0.5">
        <Heading level={3} as="div" className="truncate">
          {name}
        </Heading>
        <Text variant="muted" as="span" className="truncate">
          {email}
        </Text>
      </span>
    </Button>
  );
}
