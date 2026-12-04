# App design

Status: approved 2026-12-04

## Product
<!-- Who the product is for and what they do with it. Your agent drafts this with you after setup. -->
- A phone app for fans of a sports podcast network, where each team has its own daily show.
- Fans follow teams and shows, then get a personal feed of episodes, news and shorts for them.
- They play audio and video episodes in a full player, keep a queue, and pick up where they left off.
- Fans sign up or sign in, set preferences in onboarding, and manage their account in Settings.
- The fan app is for phones only (about 390px wide). English, US formats. On-demand only, no live streams.
- The admin panel is a separate part (PO 2026-12-04): a web page where company admins find users, see their activity and block or unblock them. It works on a computer, a tablet and a phone.
- Clickable front-end on mock data: fictional teams, shows and hosts. No real backend.

## Rules
<!-- Your preferences that every agent MUST follow, one per line and numbered, e.g.
- **R1** No checkboxes: use switches. (2026-11-04)
-->
- **R1** Dark theme only. (2026-12-04)
- **R2** The primary colour is white. Every other colour comes from artwork. (2026-12-04)
- **R3** Build everything from the kit. If something is missing, extend the kit. (2026-12-04)
- **R4** Objects of one kind look the same on every screen. (2026-12-04)
- **R5** Text sizes come only from the text styles. (2026-12-04)
- **R6** Each screen has one focus. (2026-12-04)
- **R7** A long press opens the same actions as ⋯, except on the Shorts video. (2026-12-04)
- **R8** Removing something from a list never asks first: it happens at once, with Undo. (2026-12-04)
- **R9** Search opens on the page it belongs to, never on a separate screen. (2026-12-04)
- **R10** The app behaves like a native one: sheets work like iOS sheets, and content can't be selected. (2026-12-04)

## Terms
<!-- Check before writing UI text. Add a row when you introduce a term.
| Term | UI wording | Avoid |
|---|---|---|
| Captured document | Scan | Capture, file |
-->
| Term | UI wording | Avoid |
|---|---|---|
| A podcast series (usually one per team) | Show | Podcast, series, program, channel |
| One installment of a show | Episode | Podcast, track, video, item |
| Short vertical video | Short | Clip, reel, story, highlight |
| Get a show or team in your feed | Follow / Unfollow | Subscribe, favorite, like, add |
| Your followed shows and teams | Following | Subscriptions, favorites, my teams |
| Ordered list of what plays next | Queue | Playlist, list |
| The next episode in the queue (player section) | Up next | Next episode |
| Put an episode at the top of the queue | Play next | Play after, queue next |
| Put an episode at the end of the queue | Add to queue | Save, add to list, add to playlist |
| Episodes started but not finished | Continue listening | In progress, resume list, history |
| Sports team | Team | Club, franchise, squad |
| League | League | Conference, division, sport |
| Show presenter | Host | Anchor, presenter, author |
| Personalized home list | Feed | Timeline, stream, wall |
| Compact player above the tab bar | Mini-player (name in specs only; UI shows the episode) | Now playing bar, player bar |
| Full-screen player | Player | Now playing, playback screen |
| Days in a row with at least 90% of an episode played | Streak (sheet title "12-day streak") | Daily goal, combo |
| The personalised deck on Home | Wave ("Tune your wave" to adjust it) | Mix, radio, station |
| Played episodes | History | Recently played, played |
| The best search match, the only Play in search | Top result | Best match, featured |
| Shows of a whole league, not one team | League shows | Network shows, general |
| Manage follows from Settings | Your teams and topics | Preferences, interests |
| End the session / start one | Log out · Sign in · Create account | Sign out, Log in, Register |
| Email sent with a link | Check your inbox · Request new link | Check your email, resend link |
| Where the current episode comes from · back to it in Queue | Playing from · Jump to current | Now playing from, back to current |
| Continue a started episode (labelled buttons) | Resume | Continue, Play from where you left off |
| Open the phone's share sheet | Share | Copy link, Send |
| Take an episode out of a list | Remove from queue · Remove from Continue listening | Delete, Clear |
| Start the tuned wave / its list in the Tune sheet | Play wave · In your wave | Apply, Save, Up next |
| Long analysis episodes (Tune mix option) | Deep dive | Long read, Analysis |
| Streak sheet goal and record | Next milestone · Best streak | Goal, Record, Longest streak |
| One missed day a week that keeps the streak | Rest day | Freeze, Skip, Pause day |
| A started wave (deck card footer) | Resume · 3 of 8 | Continue, Part 3/8 |
| The wave settings group in Preferences | Your wave | Wave settings, Mix settings |
| Play a follow's newest episode | Play latest | Play newest, Latest episode |
| Open the team or show page from a menu | Go to <name> | Open team, View show |
| Hide a story, short or suggestion | Not interested | Hide, Dismiss, Dislike, Skip, Remove |

## Decisions
<!-- Recurring choices lifted from screens, with the screens that use them, e.g.
- **D1** Detail screens open as full pages, not drawers. Used by: LoanDetailsScreen.
-->
- **D1** Neutral brand, dark surfaces. White is the primary colour: buttons and active states are white with dark text. Colour on screen comes from artwork (D9), not from a brand colour (PO 2026-12-03). Used by: every screen.
- **D2** Rounded shapes. Buttons, badges and chips are pills, icon buttons are circles, cards and covers have rounded corners, and a nested corner follows the one around it. Radii, outlines on imagery and shadows are theme tokens. Used by: every screen.
- **D3** Instrument Sans for all text, with digits of equal width so times and counts line up. Icons are Phosphor, filled; plain marks (check, close, minus, ⋯) are bold instead. Used by: every screen.
- **D4** Four heading sizes (34, 24, 19, 16) and two text sizes (15, 13). Fields you type in are 16, because iOS zooms the page on anything smaller. Used by: every screen.
- **D5** Dark only until light mode is designed screen by screen; Settings has no theme choice (PO 2026-12-03). Used by: every screen.
- **D6** One app frame: a phone column, content running under the status bar, and a tab bar that never moves, with the mini-player right above it. A pushed page slides in from the right and Back slides it out; tabs, the player and the sign-in prompts cross-fade, and so does moving between the signed-out screens and the app. A tap on the mini-player grows it into the player; a sideways drag on it seeks. The mini-player is hidden on Home while the deck is in view, in Shorts, and while a search field has focus. No motion under reduced motion. Used by: every screen.
- **D7** Feed objects are the same everywhere. The meta line reads team tag · source · time, and the time is always at the right end. Image news is a card; episodes and text news are rows. Everything tappable reacts to a press: rows light up, cards and buttons shrink a little. Everything with ⋯ opens the same actions on a long press (PO 2026-12-03), except the Shorts video, where a press pauses. Used by: HomeScreen, BrowseScreen, TeamScreen, ShowScreen, HostScreen, LibraryScreen, QueueScreen, PlayerScreen.
- **D8** Text sizes live in the styles, never in a screen (PO 2026-12-03). Beyond headings and text there are four named styles: RowTitle (titles of rows and cards), Caption (labels of tabs, tags and shorts), MetaTime (times) and Monogram (initials). A new style needs the PO's yes. Used by: every screen.
- **D9** Colour comes from the artwork: backdrops, glow, the mini-player and Play take it from the cover, and a colourless cover gets a light Play. Tiles in Browse have their own colour, which carries into the tile's page. Used by: HomeScreen, PlayerScreen, EpisodeScreen, BrowseScreen, TileScreen.
- **D10** Shape tells the kind: teams, leagues, people and cities are round; shows and episodes are square; a topic is an icon tile. Used by: every screen that shows them.
- **D11** Pushed pages share one top bar: Back and ⋯ float on glass over imagery, and after the hero a compact bar with the title takes over. Used by: TeamScreen, ShowScreen, HostScreen, NewsScreen, EpisodeScreen, TileScreen, PlayerScreen.
- **D12** Video surfaces are always dark, whatever the theme. Used by: ShortsScreen, PlayerScreen.
- **D13** Signed-out screens have only a Back chevron, a large title and the primary button at the bottom. Continue with Apple or Google signs up and signs in in one step, and an existing account goes straight to Home (PO 2026-12-03). Sign in by email is reached from the email screen. The Apple and Google buttons follow those companies' guidelines. Used by: all Auth screens.
- **D14** Settings pages are grouped lists on soft cards, with an icon per row and a chevron only where the row opens something. Used by: SettingsScreen and its pages.
- **D15** Home's right control follows the card: Back to now playing on another episode or mix, Tune your wave on the Wave, Save to Library on a team mix. Used by: HomeScreen.
- **D16** Onboarding builds the Home deck in place: picks fly into it and the Wave joins last, at the front. Play then hands over to Home without a jump. Used by: OnboardingScreen, HomeScreen.
- **D17** Content runs under the status bar, and top bars cover it with their blur. Used by: every screen.
- **D18** The Wave is audio only. Video episodes stay in the feed, on show pages and in the player. Used by: HomeScreen, TuneWaveSheet, PlayerScreen, OnboardingScreen.
- **D19** Top bars have no fill: content blurs and fades under them. Every fade in the app uses one curve, so no bands or hard edges show. On tab pages the title scrolls away and the main control stays (search in Browse, tags on Home). Library and Settings have no such control, so their short title stays. Used by: every screen.
- **D20** Removing something from a list never asks first: it happens at once, with Undo. Destructive account actions ask for confirmation. Used by: EpisodeActionsSheet, QueueScreen, ContinueListeningScreen, SettingsScreen.
- **D21** One search field everywhere. Used by: BrowseScreen, LibraryScreen, OnboardingScreen.
- **D22** One base for every sheet and dialog.
  - Sheets behave like iOS sheets: they stop below the status bar, the header and footer stay put, and only the body scrolls, with soft edges and no lines (PO 2026-12-03).
  - Headers are left-aligned and show the object they are about. The Streak sheet keeps its centred celebration.
  - Actions are grouped by meaning, with destructive ones last in red. Rows that go somewhere have a right arrow (PO 2026-12-03).
  - A confirmation shows the object, asks one question with its full name and says what changes. It has at most one primary button, with Cancel under it.
  - Used by: all sheets and dialogs.
- **D23** News without a photo gets a generated cover in the team's colour with its crest and no text (PO 2026-12-03). Used by: every screen with image news.
- **D24** In Home's feed each day starts with a slider of news, followed by audio episodes only. Used by: HomeScreen.
- **D25** Each screen has one focus. Text has four levels of emphasis: focus (page title, main object), content (section and row titles), utility (chips, secondary links) and meta (times, captions). Text on imagery stays white. Used by: every screen.
- **D26** Search runs in place on the page it belongs to, never on a separate screen (PO 2026-12-03). Cancel brings the page back where it was. Used by: BrowseScreen.
- **D27** Objects of one kind look the same everywhere (PO 2026-12-03): list rows, chips, segmented choices, fields and playback buttons each have one look. Previous and Next are large on Home, where they change the card, and small in the player, where −15 and +30 matter more. Used by: every screen.
- **D28** Glass is one recipe with two strengths: light for controls over imagery, dark for panels and labels that carry text over photos or video. Used by: every screen with imagery.
- **D29** The app behaves like a native one (PO 2026-12-04): content can't be selected or dragged out, and the page scrollbar shows only on long lists. Text fields work as usual. Used by: every screen; the scrollbar on QueueScreen, HistoryScreen, ContinueListeningScreen.

Sizes, tokens and variant names live in `src/theme/theme.css` and the kit (`src/components/ui`), and show in Storybook (Project/Components). Don't repeat them here.
