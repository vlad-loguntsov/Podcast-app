# ShortsScreen

Status: approved 2026-12-04 · 9d4c67c90c07

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** ShortsScreen (`src/flows/shorts/ShortsScreen.tsx`)
- **Kind:** page
- **Route:** `/shorts/:id` (sample `/shorts/s04`); `/shorts`
- **Flow:** Shorts
- **Role:** fan
- **Opened from:** BrowseScreen (link); HomeScreen (link); ShowScreen (link); TeamScreen (link)
- **Exits:** BrowseScreen (navigate to `/browse`); ShortsMoreSheet (opens it); TeamScreen (link to `/teams/${…}`); UnfollowSheet (opens it); a computed address (link); a computed address (navigate)
- **States:** default, for-you, caught-up, empty, error, loading
- **Data:** `useShortsScreenData()` (inferred return type)
- **Custom components:** ShortSlide (`src/flows/shorts/ShortSlide.tsx`)
<!-- facts:end -->

## Purpose
The Shorts tab (E4-1–E4-3): fans flick through short vertical videos from the teams and shows they follow, then keep going with recommendations. Each short points back to where it came from and to the full episode, so a short is a way into the podcasts, not a dead end.

## Behaviour for developers
- **Pager:** one short per screen, vertical CSS scroll snap. Only the short on screen plays (muted autoplay, looped); a short that leaves the screen pauses and rewinds. Others preload metadata only.
- **Tap on video:** pause / play. Paused shows a Play mark in a glass circle; resuming flashes it once.
- **Top bar:** ⋯ (left) opens ShortsMoreSheet; disabled on end cards. Following | For you (centre) switches the feed and starts it from the top; a horizontal swipe on the video does the same (left = For you, right = Following). Mute (right): sound starts muted and the choice holds while the viewer is open (feed switches included).
- **Island:** title + date; source avatar + name (→ `/shows/:id` or `/teams/:id`), team tag next to a show (→ team page), a team's league under a team; Follow "+" → "✓" and the toast "Following <name>"; tapping ✓ opens the Unfollow sheet → toast "Unfollowed <name>". Funnel row: related episode "From the episode · <title> · <duration> ›" → `/episodes/:id`; else "From <show> ›" → show page; else "More on <team> ›" → team page (PD-27). The line at the island's top edge is the watched part of the current video.
- **Layout of a short:** the video fills the space from the top of the screen to about the middle of the island (cover, centred), so it sits higher than a full-bleed video. It runs 80px under the island's glass; its last 160px fade into the dark background along an eased curve (T-037: ease-in-out-sine, 9 stops, the shared `edge-fade` utility; about half dark at the island's top edge, solid at the video's end, no band or hard edge), so the title row has the picture behind it and the funnel row sits on near-solid dark. Below that there is no video: only dark behind the island and the tab bar. The island height follows its content; the fade moves with it. Loading and the end-of-feed backdrop use the same overlap and fade.
- **Island look:** borderless dark glass (D28): background at 55% + backdrop blur, 17px corners. Date in the muted text colour (not subtle) so it stays readable over a bright frame. Checked on a pure white frame: the title row sits on a dark grey (white title at least 8:1, date at least 4:1).
- **Buttons look like tags (PO wave 3):** Follow and the funnel row use the TeamTag fill (soft white 7%, no outline). ⋯ and mute use light glass (white 12% + blur, D28) because they float over the video. ⋯, mute and Follow are circles and shrink to 90% on a press, like TeamTag; the funnel row shrinks to 97.5%, like a card. Follow "+" has a full white icon; "✓ Following" a muted one.
- **Toasts** show at the top in this screen: the island covers the usual bottom spot.
- **Feeds:** Following = new shorts from followed sources (PD-9, PD-19), then the "You're all caught up" end → "Watch For you" switches feed. For you = recommendations, then "You've seen them all" → "Start over" scrolls to the top (the real feed would be endless).
- **End of a feed:** after swiping past the last short, the next snap shows that last short (its frame and island position) under a blurred glass overlay (background at 55% + blur) with the end text and one white primary button. When the feed had no shorts (caught-up, empty Following) the end shows on plain dark.
- **`/shorts/:id`:** opens Following at that short, then more from the same source, then the rest. With no follows it opens For you at that short.
- **States:** `default` (Following), `for-you`, `caught-up` (nothing new: the caught-up card first), `empty` (no follows: opens on For you with the note "Follow teams to fill Following"; the Following tab shows "Nothing in Following yet" → Find teams → `/browse`), `error` (first short can't play: text + Next, the island stays so the source and episode are still reachable), `loading` (dark skeleton in the same layout: video area fading to dark, spinner, glass island skeleton; tab bar stays).
- No mini-player here (the wave is paused, PD-18); it returns on the other tabs. The viewer is always dark, whatever the app theme.
- Following from For you (PO decision 2026-12-03): following a source there adds its shorts to Following right away.
- Rotation (PO decision 2026-12-03): Shorts stay vertical; turning the phone changes nothing (less work, one layout). Landscape videos show inside the vertical frame.

## Why this shape
- **Vertical pager, not stories** (PD-9): one swipe = next short is the pattern fans already know from every short-video app.
- **No right-side rail** (PD-18 update): likes, comments and share are out of scope, so a rail would be three icons that do nothing or a rail with one icon. Everything a short needs (who made it, follow, where to go next) fits in one island.
- **Island instead of loose text on the video:** it keeps the mini-player's shape (17px corners, thin progress line at the edge), so Shorts looks like part of the app and the island takes the mini-player's place, which is hidden here.
- **Video ends where the island starts (PO feedback):** a full-bleed video ran under the island and the tab bar, so the bottom third of every short was hidden and the island had to be opaque to stay readable. Ending the video at the island's top edge moves the picture up, shows all of it, and the fade into dark gives the island calm, even ground. Text stays readable without an opaque card.
- **Dark glass island, not an opaque card (PO feedback):** an opaque card looked like a separate panel pasted over the video.
- **Eased fade (T-037, PO: softer):** the old three-stop linear fade showed a band where the video met the dark island area. An eased curve has no kinks, so the video melts into the dark; the island stays on near-solid dark ground. The tab bar's own fade (shared chrome) uses the same curve.
- **Clearer glass, no border, video behind its top half (PO wave 3):** with the video ending 32px into the island the glass had only dark behind it, so "more transparent" would have changed nothing. Letting the video run 80px under it puts the picture behind the title row, where the blur shows it; the fade keeps the lower rows (source, funnel) on calm dark ground, so the bottom of the short is still not hidden behind controls. The border went because the glass edge already reads against the video and the border made the island look like a framed panel. The fade (not the glass) does most of the darkening, so the title reads on a white frame. The glass itself is the app's shared dark glass (D28).
- **Tag look for the buttons (PO wave 3):** the solid white Follow "+" and the 12% glass circles were the loudest things on the screen besides the video. The tag fill makes every control on the island one quiet family with the team tag next to Follow (⋯ and mute are back on the shared light glass, D28), so the eye goes to the video and the funnel row's text. The only solid white element left is the end card's primary button.
- **End of feed as a blurred overlay on the last short (PO feedback):** the fan stays "in" the short they just watched, so the end reads as "this feed is done" rather than a new empty page. One white primary button (primary is white in dark mode), the only solid white element on screen, so it is clearly the next step.
- **Funnel row is text only, at least 48px:** it's the main business action (short → episode), so it's a full-width, easy target, but quieter than Play so it doesn't fight the video. Duration on the right, as in every meta row.
- **Follow "+" as a small icon button:** the source row is the identity; a full "Follow" pill would push the name and tag into truncation.
- **Tab bar stays** (PD-18): short-video apps keep navigation; leaving should be one tap.
- **Mute top right, starting muted:** autoplay with sound is blocked by browsers and rude on a bus; the control sits where users of short-video apps look for it.
- **End cards** instead of silently looping, so fans know they have seen everything new from their teams (PD-9) and get a clear next step.
- Text emphasis (D25 levels, T-033): the short's title is the focus (full white over the video). The source name is content (88%); the funnel row ("From the episode" or the page link) is a navigation row, so its title is utility (72%).

## Dropped alternatives
- Right-side rail with avatar, Follow and "Full episode" (first PD-18 proposal): replaced by the island.
- Likes, comments, share, favorites: out of scope (PD-18).
- Stories with tap-to-advance: rejected in PD-9.
- Fullscreen without the tab bar: only for landscape/fullscreen video (not in this task).
- Toasts at the bottom: they covered the funnel row.
- Full-bleed video with a bottom scrim under an opaque island (first version): hid the lower part of the video; replaced by the video ending at the island.
- Just lowering the glass opacity with the old 32px overlap (wave 3): nothing behind the glass but dark, so no visible change.
- Full-bleed video behind the whole island (wave 3): the strongest glass effect, but it brings back the hidden bottom third the PO rejected and fails contrast on bright frames without a heavy scrim.
- The shared FollowButton's solid white "+" on the island: kept on content pages (where Follow is the main action), replaced here by a local tag-style ShortFollowButton.
- End of feed as a separate solid card: felt like leaving the viewer; replaced by the blurred overlay on the last short.

## Open questions
- None.
