import {
  ArrowRightIcon,
  CaretDownIcon,
  DotsThreeIcon,
  InfoIcon,
  ShareFatIcon,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TopBarButton } from "@/shared/ui/TopBarButton";
import { TopBarTitle } from "@/shared/ui/TopBarTitle";

/**
 * Player header (PD-15): collapse chevron, "Playing from: <mix>" and ⋯ with
 * Go to show · Go to team · Episode page · Share. Both Go to rows use the one
 * Go to arrow, as in every sheet (PO 2026-12-03).
 */
export function PlayerTopBar({
  mixName,
  showId,
  teamId,
  episodeId,
  onCollapse,
  onShare,
}: {
  mixName: string;
  showId: string;
  teamId?: string;
  episodeId: string;
  onCollapse: () => void;
  /** Opens the phone's share sheet for the episode. */
  onShare: () => void;
}) {
  return (
    <header className="flex h-14 items-center gap-2 px-2">
      <TopBarButton aria-label="Close player" onClick={onCollapse}>
        <CaretDownIcon weight="bold" />
      </TopBarButton>
      <TopBarTitle label="Playing from" align="center">
        {mixName}
      </TopBarTitle>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <TopBarButton aria-label="More options">
            <DotsThreeIcon weight="bold" />
          </TopBarButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuItem asChild className="h-11 gap-3 px-3">
            <Link to={`/shows/${showId}`}>
              <ArrowRightIcon weight="fill" className="size-5" />
              Go to show
            </Link>
          </DropdownMenuItem>
          {teamId && (
            <DropdownMenuItem asChild className="h-11 gap-3 px-3">
              <Link to={`/teams/${teamId}`}>
                <ArrowRightIcon weight="fill" className="size-5" />
                Go to team
              </Link>
            </DropdownMenuItem>
          )}
          <DropdownMenuItem asChild className="h-11 gap-3 px-3">
            <Link to={`/episodes/${episodeId}`}>
              <InfoIcon weight="fill" className="size-5" />
              Episode page
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={onShare} className="h-11 gap-3 px-3">
            <ShareFatIcon weight="fill" className="size-5" />
            Share
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
