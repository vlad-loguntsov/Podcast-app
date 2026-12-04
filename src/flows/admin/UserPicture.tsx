import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import { Text } from "@/shared/ui/typography";

/** A profile picture; a click shows it large. Without a picture: initials. */
export function UserPicture({
  src,
  monogram,
  caption,
}: {
  src?: string;
  monogram?: string;
  caption: string;
}) {
  return (
    <div className="relative shrink-0 rounded-full">
      <EntityThumb kind="person" src={src} monogram={monogram} size="lg" />
      {src && (
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="plain"
              size="overlay"
              aria-label={`View picture: ${caption}`}
            />
          </PopoverTrigger>
          <PopoverContent align="start">
            <img
              src={src}
              alt={caption}
              className="aspect-square w-full rounded-md object-cover"
            />
            <Text variant="small">{caption}</Text>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}
