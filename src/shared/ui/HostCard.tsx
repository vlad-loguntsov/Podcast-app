import { Link } from "@tanstack/react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Text } from "./typography";
import { RowTitle } from "./RowTitle";
import type { HostCardProps } from "./HostCard.types";

/**
 * Host card (PD-21): photo, name, role; opens /hosts/:id. Large = portrait
 * photo card for the team page (up to 3 in a row); compact = round photo,
 * 88px wide so a name gets two centred lines instead of an ellipsis (T-034).
 */
export function HostCard({
  id,
  name,
  role,
  photo,
  size = "large",
}: HostCardProps) {
  return size === "large" ? (
    <Card asChild variant="pressable" className="min-w-0">
      <Link to={`/hosts/${id}`}>
        <img src={photo} alt="" className="aspect-[4/5] w-full object-cover" />
        <div className="p-2.5">
          <RowTitle className="truncate">{name}</RowTitle>
          <Text as="div" variant="small" className="truncate">
            {role}
          </Text>
        </div>
      </Link>
    </Card>
  ) : (
    <Button asChild variant="plain" size="person">
      <Link to={`/hosts/${id}`}>
        <Avatar className="size-16">
          <AvatarImage src={photo} alt="" />
          <AvatarFallback>{name}</AvatarFallback>
        </Avatar>
        <div className="w-full">
          <Text
            as="div"
            variant="small"
            className="line-clamp-2 text-content-foreground"
          >
            {name}
          </Text>
          <Text
            as="div"
            variant="small"
            className="mt-0.5 truncate text-subtle-foreground"
          >
            {role}
          </Text>
        </div>
      </Link>
    </Button>
  );
}
