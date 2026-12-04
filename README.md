# Podcast-app
Podcast application

**Try the demo:** https://vlad-loguntsov.github.io/Podcast-app/ (sign-in is simulated, nothing is sent anywhere)

## Demo content

The app is a skeleton: without demo content every screen shows neutral placeholders ("Team name 1", grey covers).

- **See the designed app:** put the demo content pack into this folder as `demo`, then run `node demo/connect.mjs`. The pack is a separate repository (https://github.com/vlad-loguntsov/Podcast-app-demo) and is never committed here.
- **Connect a backend:** replace the mock lookup in each screen's `use<Screen>Data.ts` and keep what it returns. `src/flows/_mocks/demoContentTypes.ts` lists the content the screens need.

<!-- foundry:readme:start -->
# shadcn design project

This project uses LeverX’s Design-in-Code method with shadcn. Designers build screens with mock data. Developers connect them to real data, state and APIs.

## First time

Install Node 24.22 or newer within Node 24, or Node 26.13.0 or newer within Node 26. Install Git 2.28 or newer. In the project folder, run `npm ci`.

## Run locally

- `npm run dev` — Start the app (http://localhost:5173) and Storybook (http://localhost:6006) together.
- `npm run dev:app` — Start the app on its own.
- `npm run dev:storybook` — Start Storybook on its own.

## Roles

The default role is **Designer**. Front-end developers set their local role with `git config --local foundry.role developer`.

## Where things live

- `src/flows/` holds screens and routes, with view notes alongside the screens.
- `design/app.design.md` holds project-wide design rules and decisions.
- `src/stories/` holds Storybook examples, including Theme Showcase and Flow Map.

<!-- foundry:built:start -->
## What's built

### Admin

| Screen or view | URL | Purpose | Design note |
|---|---|---|---|
| Admin sign in | `/admin` | Company admins sign in here to look after the app's users (E6-3). It's separate from the fan sign-in. | Approved 2026-12-04 |
| Block User Dialog | Opens from `/admin/users` | An admin confirms blocking a user and writes down why. | Approved 2026-12-04 |
| Users | `/admin/users` | Admins find a user, see what they did in the app, and block or unblock them (E6-3). It's a web page for a computer that also works on a tablet and a phone. | Approved 2026-12-04 |

### Auth

| Screen or view | URL | Purpose | Design note |
|---|---|---|---|
| Your account is blocked | `/account-blocked` | Tells a fan that an admin blocked their account (E6-3) and how to dispute it. | Approved 2026-12-04 |
| Change Email Sheet | Opens from `/verify-email` | Fix the email address on Verify email (E1-4) without going back through the sign-up form. | Approved 2026-12-04 |
| Forgot password | `/forgot-password` | Users who forgot the password request a reset link (E1-10). | Approved 2026-12-04 |
| Inbox Sheet | Opens from `/forgot-password`, `/verify-email` | A simulated email app (PD-28) so the links in the verification and password reset emails can be clicked in the prototype. | Approved 2026-12-04 |
| Launch | `/` | The app's opening. While the app loads, everyone who opens it sees a short sound-and-stadium moment that ends on the app's name and leads to Welcome. | Approved 2026-12-04 |
| Terms of Service | `/legal/privacy`, `/legal/terms` | Read the Terms of Service or the Privacy Policy before having an account (E1-5, E1-6), opened from the fine print on Welcome. | Approved 2026-12-03 |
| Legal Sheet | Opens from `/sign-up` | Shows the Terms or the Privacy Policy over the sign-up form (E1-5, E1-6) so the user can read before agreeing without losing what they typed. | Approved 2026-12-04 |
| Verification link expired | `/reset-password/expired`, `/verify-email/expired` | Shown when an old email link is opened (E1-4, E1-10): verification at `/verify-email/expired`, password reset at `/reset-password/expired`. It explains why and gives one way forward. | Approved 2026-12-04 |
| Continue with Apple | `/welcome/apple`, `/welcome/google` | Marks where the Apple or Google screen opens (E1-1, E1-2, E1-8, E1-9), so "Continue with Apple / Google" on Welcome can be clicked end to end without a real provider (PD-28). One path per provider serves new and returning fans. | Approved 2026-12-04 |
| Set a new password | `/reset-password/:token` (sample `/reset-password/k7f2q9`) | Where the reset link lands (E1-10): the user sets a new password and is signed in right away (SITEMAP 7b Q6). | Approved 2026-12-04 |
| Sign in | `/sign-in` | Returning email users sign in (E1-7) or start a password reset (E1-10). Apple and Google fans never come here: "Continue with Apple / Google" on Welcome signs them in. | Approved 2026-12-04 |
| Sign up with email | `/sign-up` | The email screen ("Continue with email" on Welcome). New fans create an account with email and password (E1-3) and accept the Terms and Privacy Policy (E1-5, E1-6); returning email fans go to Sign in from here. | Approved 2026-12-04 |
| Verify email | `/verify-email` | After Create account the user confirms the email address (E1-4): we tell them where the link went and give them ways to reach it, resend it or fix the address. | Approved 2026-12-03 |
| Email verified | `/verify-email/success` | Where the verification link lands (E1-4): confirms the email and moves the new user on to Onboarding. | Approved 2026-12-04 |
| Welcome | `/welcome` | First screen after Launch for someone who is signed out (E1-1, E1-2, E1-3). It sells the product in one line over a stadium video and offers the three ways in: Apple, Google and email. Apple and Google serve new and returning fans alike; returning email fans reach Sign in from the email screen. | Approved 2026-12-04 |

### Browse

| Screen or view | URL | Purpose | Design note |
|---|---|---|---|
| Browse | `/browse/search`, `/browse` | The Browse tab (E3-9, E3-10, E3-14): a fan who does not know exactly what to play looks around the network. They find leagues, cities and topics, see what is popular this week, get a few personal suggestions they can follow on the spot, and jump to video episodes, shorts, hosts and cities. It is also where fans search: tapping the search field turns this page into search in place (E3-9), to look up a team, show, episode or host by whatever they remember: a nickname ("hawks"), an abbreviation ("HCH") or a city ("lakeview"). | Approved 2026-12-04 |
| League page | `/browse/categories/:id` (sample `/browse/categories/draft`), `/browse/cities/:id` (sample `/browse/cities/harbor-city`), `/browse/leagues/:id` (sample `/browse/leagues/cpl`) | The page behind a Browse tile (E3-10): one league, city or category. A fan opens it from "Leagues and more", a city chip, the Featured banner or a city in search, sees its shows and teams in one place and follows the ones they want. | Approved 2026-12-04 |
| Episode Actions Sheet | Opens from `/browse/categories/:id` (sample `/browse/categories/draft`), `/browse/cities/:id` (sample `/browse/cities/harbor-city`), `/browse/leagues/:id` (sample `/browse/leagues/cpl`), `/episodes/:id` (sample `/episodes/e03`), `/home`, `/hosts/:id` (sample `/hosts/mateo-torres`), `/library/continue`, `/library/history`, `/library`, `/news/:id` (sample `/news/n01`), `/player/queue`, `/player`, `/shows/:id` (sample `/shows/hawks-film-room`), `/teams/:id` (sample `/teams/hawks`) | The actions for one episode (E3-7), opened from ⋯ on any episode row (the player's and the queue's too) and on the episode page: Play (Resume once started), Play next, Add to queue or Remove from queue, Go to show, Share, and Remove from Continue listening for started episodes. Lets the fan manage the queue and their Continue listening list without leaving the screen. | Approved 2026-12-04 |
| Streak Sheet | Opens from `/browse/search`, `/browse`, `/home`, `/settings/profile-picture`, `/settings` | Shows the fan their app-wide listening streak (E3-16, PD-9) as a small celebration, and makes keeping it easy: how this week went, how far the next milestone is, and one tap to play today's episode when today does not count yet. Opened by tapping the streak chip. | Approved 2026-12-04 |
| Unfollow Sheet | Opens from `/browse/categories/:id` (sample `/browse/categories/draft`), `/browse/cities/:id` (sample `/browse/cities/harbor-city`), `/browse/leagues/:id` (sample `/browse/leagues/cpl`), `/browse/search`, `/browse`, `/episodes/:id` (sample `/episodes/e03`), `/hosts/:id` (sample `/hosts/mateo-torres`), `/library`, `/player`, `/shorts/:id` (sample `/shorts/s04`), `/shorts`, `/shows/:id` (sample `/shows/hawks-film-room`), `/teams/:id` (sample `/teams/hawks`) | Confirms an unfollow (E3-1, PD-21) so a fan does not lose a team or show from the feed by a stray tap. Opened from a "Following" button or a ⋯ menu. | Approved 2026-12-04 |

### Content

| Screen or view | URL | Purpose | Design note |
|---|---|---|---|
| Host | `/hosts/:id` (sample `/hosts/mateo-torres`) | A host's profile (E3-12): who presents the shows, what they host and their latest episodes. Fans reach it from host cards on team and show pages. There is no host follow (PD-26): following happens on the shows. | Approved 2026-12-04 |
| News article | `/news/:id` (sample `/news/n01`) | The in-app news reader (E3-15, PD-27): a fan taps a news card or row and reads the story without leaving the app, then moves on to the episodes that discuss it. | Approved 2026-12-04 |
| Show | `/shows/:id` (sample `/shows/hawks-film-room`) | The page of one show (E3-11): a fan checks what the show is, plays the latest episode or follows it, and browses its episodes, shorts and hosts. Reached from show tiles, episode ⋯ "Go to show", the player and search. | Approved 2026-12-04 |
| Team About Sheet | Opens from `/teams/:id` (sample `/teams/hawks`) | Shows the full About of a team (E3-11, E3-13) for fans who want more than the one line in the hero: the story, key facts, achievements, where to go next and the team's actions, without leaving the team page. | Approved 2026-12-04 |
| Team | `/teams/:id` (sample `/teams/hawks`) | The team hub (PD-4, PD-20): a fan lands here from a team tag, a deck card, Browse or Library and gets everything about one team in one scroll. The first screen does the two jobs that matter: follow the team and play its mix. Shorts, shows, hosts and the team's own feed come on scroll. | Approved 2026-12-04 |
| Episode Actions Sheet | Opens from `/browse/categories/:id` (sample `/browse/categories/draft`), `/browse/cities/:id` (sample `/browse/cities/harbor-city`), `/browse/leagues/:id` (sample `/browse/leagues/cpl`), `/episodes/:id` (sample `/episodes/e03`), `/home`, `/hosts/:id` (sample `/hosts/mateo-torres`), `/library/continue`, `/library/history`, `/library`, `/news/:id` (sample `/news/n01`), `/player/queue`, `/player`, `/shows/:id` (sample `/shows/hawks-film-room`), `/teams/:id` (sample `/teams/hawks`) | The actions for one episode (E3-7), opened from ⋯ on any episode row (the player's and the queue's too) and on the episode page: Play (Resume once started), Play next, Add to queue or Remove from queue, Go to show, Share, and Remove from Continue listening for started episodes. Lets the fan manage the queue and their Continue listening list without leaving the screen. | Approved 2026-12-04 |
| News Actions Sheet | Opens from `/home`, `/teams/:id` (sample `/teams/hawks`) | The actions for one news story (PO 2026-12-03: "news has no ⋯"), opened from ⋯ or a long press on any news card or text news row (Home's news sliders, the team feed). The fan can jump to the team the story is about, pass the story on, or tell the feed they don't want stories like it, without opening the story. | Approved 2026-12-04 |
| Unfollow Sheet | Opens from `/browse/categories/:id` (sample `/browse/categories/draft`), `/browse/cities/:id` (sample `/browse/cities/harbor-city`), `/browse/leagues/:id` (sample `/browse/leagues/cpl`), `/browse/search`, `/browse`, `/episodes/:id` (sample `/episodes/e03`), `/hosts/:id` (sample `/hosts/mateo-torres`), `/library`, `/player`, `/shorts/:id` (sample `/shorts/s04`), `/shorts`, `/shows/:id` (sample `/shows/hawks-film-room`), `/teams/:id` (sample `/teams/hawks`) | Confirms an unfollow (E3-1, PD-21) so a fan does not lose a team or show from the feed by a stray tap. Opened from a "Following" button or a ⋯ menu. | Approved 2026-12-04 |

### Home

| Screen or view | URL | Purpose | Design note |
|---|---|---|---|
| Home | `/home` | The first screen a signed-in fan sees. In one tap they start listening to today's news about their teams (the wave), or pick a single team's mix. Below, Today lists the updates behind it: Shorts, a slider of news, then audio episodes. | Approved 2026-12-04 |
| Episode Actions Sheet | Opens from `/browse/categories/:id` (sample `/browse/categories/draft`), `/browse/cities/:id` (sample `/browse/cities/harbor-city`), `/browse/leagues/:id` (sample `/browse/leagues/cpl`), `/episodes/:id` (sample `/episodes/e03`), `/home`, `/hosts/:id` (sample `/hosts/mateo-torres`), `/library/continue`, `/library/history`, `/library`, `/news/:id` (sample `/news/n01`), `/player/queue`, `/player`, `/shows/:id` (sample `/shows/hawks-film-room`), `/teams/:id` (sample `/teams/hawks`) | The actions for one episode (E3-7), opened from ⋯ on any episode row (the player's and the queue's too) and on the episode page: Play (Resume once started), Play next, Add to queue or Remove from queue, Go to show, Share, and Remove from Continue listening for started episodes. Lets the fan manage the queue and their Continue listening list without leaving the screen. | Approved 2026-12-04 |
| News Actions Sheet | Opens from `/home`, `/teams/:id` (sample `/teams/hawks`) | The actions for one news story (PO 2026-12-03: "news has no ⋯"), opened from ⋯ or a long press on any news card or text news row (Home's news sliders, the team feed). The fan can jump to the team the story is about, pass the story on, or tell the feed they don't want stories like it, without opening the story. | Approved 2026-12-04 |
| Streak Sheet | Opens from `/browse/search`, `/browse`, `/home`, `/settings/profile-picture`, `/settings` | Shows the fan their app-wide listening streak (E3-16, PD-9) as a small celebration, and makes keeping it easy: how this week went, how far the next milestone is, and one tap to play today's episode when today does not count yet. Opened by tapping the streak chip. | Approved 2026-12-04 |
| Tune Wave Sheet | Opens from `/home`, `/settings/preferences` | Lets the listener shape their wave without leaving Home: which teams and topics it plays, more news or more deep dives, and how long the episodes are. They see the result before they play it. | Approved 2026-12-04 |

### Library

| Screen or view | URL | Purpose | Design note |
|---|---|---|---|
| Clear History Dialog | Opens from `/library/history` | Confirm before wiping the listening history (E3-5), opened from "Clear" in the History header, because it can't be undone. | Approved 2026-12-04 |
| Continue listening | `/library/continue` | The full list of episodes the fan has started but not finished (E3-5), reached from the "Continue listening" pinned row in Library. They pick one up where they left off. | Approved 2026-12-04 |
| Follow Actions Sheet | Opens from `/library` | Actions on one follow in Library (PD-25), opened from ⋯ or a long press on a follow row: play its newest episode, open its page, share it, or start unfollowing. | Approved 2026-12-04 |
| History | `/library/history` | Played episodes (E3-5, E3-7), reached from the "History" pinned row in Library, so a fan can find and replay something they heard. | Approved 2026-12-04 |
| Library | `/library` | The fan's own shelf (E3-1, E3-5, E3-7, PD-25): one tab that holds what they were listening to, what plays next, what they played, and everything they follow. They come here to resume an episode, check the queue, find something they played, or open a followed team or show. | Approved 2026-12-04 |
| Episode Actions Sheet | Opens from `/browse/categories/:id` (sample `/browse/categories/draft`), `/browse/cities/:id` (sample `/browse/cities/harbor-city`), `/browse/leagues/:id` (sample `/browse/leagues/cpl`), `/episodes/:id` (sample `/episodes/e03`), `/home`, `/hosts/:id` (sample `/hosts/mateo-torres`), `/library/continue`, `/library/history`, `/library`, `/news/:id` (sample `/news/n01`), `/player/queue`, `/player`, `/shows/:id` (sample `/shows/hawks-film-room`), `/teams/:id` (sample `/teams/hawks`) | The actions for one episode (E3-7), opened from ⋯ on any episode row (the player's and the queue's too) and on the episode page: Play (Resume once started), Play next, Add to queue or Remove from queue, Go to show, Share, and Remove from Continue listening for started episodes. Lets the fan manage the queue and their Continue listening list without leaving the screen. | Approved 2026-12-04 |
| Unfollow Sheet | Opens from `/browse/categories/:id` (sample `/browse/categories/draft`), `/browse/cities/:id` (sample `/browse/cities/harbor-city`), `/browse/leagues/:id` (sample `/browse/leagues/cpl`), `/browse/search`, `/browse`, `/episodes/:id` (sample `/episodes/e03`), `/hosts/:id` (sample `/hosts/mateo-torres`), `/library`, `/player`, `/shorts/:id` (sample `/shorts/s04`), `/shorts`, `/shows/:id` (sample `/shows/hawks-film-room`), `/teams/:id` (sample `/teams/hawks`) | Confirms an unfollow (E3-1, PD-21) so a fan does not lose a team or show from the feed by a stray tap. Opened from a "Following" button or a ⋯ menu. | Approved 2026-12-04 |

### Onboarding

| Screen or view | URL | Purpose | Design note |
|---|---|---|---|
| Onboarding | `/onboarding` | A new fan's first minute in the app (E2-1). They pick leagues, teams, shows and alerts, and watch their Home deck being built while they do it. At the end they press Play and are on Home, with their wave ready. Anyone who doesn't want to set things up can skip at any point and gets the curated default (E3-2). | Approved 2026-12-04 |

### Player

| Screen or view | URL | Purpose | Design note |
|---|---|---|---|
| Episode | `/episodes/:id` (sample `/episodes/e03`) | The episode page (E3-4, E3-5, E3-7): what one episode is about before the fan plays it. Reached from any episode row (the row itself, not its Play) and the player's ⋯ → Episode page. The fan reads the notes, sees hosts and the show, follows the show, and starts the episode or queues it. | Approved 2026-12-04 |
| Player | `/player` | The full player (E3-4, E3-6, E3-8). The fan opens it from the mini-player or the Home deck to see what is playing, control it (pause, seek, skip, speed, previous/next), follow the show, and read about the episode without stopping playback. It is a full-screen sheet over the app: no tab bar, no mini-player. | Approved 2026-12-03 |
| Queue | `/player/queue` | The queue (E3-7, PD-14): the content of what is playing now, in order. The fan sees what already played, what plays now and what comes next, starts any item, and manages items with Play next / Add to queue. Opened from the player's Up next ("Queue"), the Home deck's left control and Library. | Approved 2026-12-04 |
| Episode Actions Sheet | Opens from `/browse/categories/:id` (sample `/browse/categories/draft`), `/browse/cities/:id` (sample `/browse/cities/harbor-city`), `/browse/leagues/:id` (sample `/browse/leagues/cpl`), `/episodes/:id` (sample `/episodes/e03`), `/home`, `/hosts/:id` (sample `/hosts/mateo-torres`), `/library/continue`, `/library/history`, `/library`, `/news/:id` (sample `/news/n01`), `/player/queue`, `/player`, `/shows/:id` (sample `/shows/hawks-film-room`), `/teams/:id` (sample `/teams/hawks`) | The actions for one episode (E3-7), opened from ⋯ on any episode row (the player's and the queue's too) and on the episode page: Play (Resume once started), Play next, Add to queue or Remove from queue, Go to show, Share, and Remove from Continue listening for started episodes. Lets the fan manage the queue and their Continue listening list without leaving the screen. | Approved 2026-12-04 |
| Unfollow Sheet | Opens from `/browse/categories/:id` (sample `/browse/categories/draft`), `/browse/cities/:id` (sample `/browse/cities/harbor-city`), `/browse/leagues/:id` (sample `/browse/leagues/cpl`), `/browse/search`, `/browse`, `/episodes/:id` (sample `/episodes/e03`), `/hosts/:id` (sample `/hosts/mateo-torres`), `/library`, `/player`, `/shorts/:id` (sample `/shorts/s04`), `/shorts`, `/shows/:id` (sample `/shows/hawks-film-room`), `/teams/:id` (sample `/teams/hawks`) | Confirms an unfollow (E3-1, PD-21) so a fan does not lose a team or show from the feed by a stray tap. Opened from a "Following" button or a ⋯ menu. | Approved 2026-12-04 |

### Settings

| Screen or view | URL | Purpose | Design note |
|---|---|---|---|
| About | `/settings/about` | About (E5-3): app name, version and credits, for fans and for support conversations ("which version are you on?"). | Approved 2026-12-04 |
| Change password | `/settings/change-password` | Change password (E5-5): the fan enters the current password and a new one; the app confirms and emails them about the change. | Approved 2026-12-04 |
| Delete Account Dialog | Opens from `/settings/profile-picture`, `/settings` | Confirm account deletion (E5-7), opened from the quiet Delete account button at the bottom of Settings. Spells out what is lost before the fan commits. | Approved 2026-12-04 |
| Log Out Dialog | Opens from `/settings/profile-picture`, `/settings` | Confirm before logging out (E1-12), opened from Log out in Settings, so a stray tap doesn't sign the fan out. | Approved 2026-12-04 |
| Notifications | `/settings/notifications` | Notification settings (PD-29): the same three switches as onboarding step 5, so the fan can change later what they chose there. | Approved 2026-12-03 |
| Your teams and topics | `/settings/preferences` | "Your teams and topics" (E2-2, E3-1, E3-2): the fan turns teams, shows and topics on or off after onboarding. This decides what the feed and the wave are built from. | Approved 2026-12-04 |
| Privacy Policy | `/settings/legal/privacy` | Privacy Policy (E5-2, E1-6): the fan reads the document they agreed to at sign-up, from Settings and About. | Approved 2026-12-03 |
| Profile Picture Sheet | Opens from `/settings/profile-picture`, `/settings` | Change or remove the profile photo (E5-6), opened from the profile block in Settings (route `/settings/profile-picture`). The fan sees the current photo and picks a new one or goes back to initials. | Approved 2026-12-04 |
| Settings | `/settings/profile-picture`, `/settings` | The Settings tab (E5-1, E5-3, E5-6, E1-12, E5-7). A signed-in fan checks who they are signed in as, changes their photo, reaches their preferences, notifications, password, support and legal pages, and logs out or deletes the account. Standard settings pattern (PD-22), so nobody has to learn it. | Approved 2026-12-04 |
| Support | `/settings/support` | Support (E5-4): the fan finds a quick answer or writes to support. | Approved 2026-12-04 |
| Terms of Service | `/settings/legal/terms` | Terms of Service (E5-2, E1-5): the fan reads the document they agreed to at sign-up, from Settings and About. | Approved 2026-12-03 |
| Streak Sheet | Opens from `/browse/search`, `/browse`, `/home`, `/settings/profile-picture`, `/settings` | Shows the fan their app-wide listening streak (E3-16, PD-9) as a small celebration, and makes keeping it easy: how this week went, how far the next milestone is, and one tap to play today's episode when today does not count yet. Opened by tapping the streak chip. | Approved 2026-12-04 |
| Tune Wave Sheet | Opens from `/home`, `/settings/preferences` | Lets the listener shape their wave without leaving Home: which teams and topics it plays, more news or more deep dives, and how long the episodes are. They see the result before they play it. | Approved 2026-12-04 |

### Shorts

| Screen or view | URL | Purpose | Design note |
|---|---|---|---|
| Shorts More Sheet | Opens from `/shorts/:id` (sample `/shorts/s04`), `/shorts` | The secondary actions for the short on screen (PD-18 top-left ⋯), kept off the video so the viewer stays clean: jump to where the short came from, or tell the app you don't want this kind of short. | Approved 2026-12-04 |
| Shorts | `/shorts/:id` (sample `/shorts/s04`), `/shorts` | The Shorts tab (E4-1–E4-3): fans flick through short vertical videos from the teams and shows they follow, then keep going with recommendations. Each short points back to where it came from and to the full episode, so a short is a way into the podcasts, not a dead end. | Approved 2026-12-04 |
| Unfollow Sheet | Opens from `/browse/categories/:id` (sample `/browse/categories/draft`), `/browse/cities/:id` (sample `/browse/cities/harbor-city`), `/browse/leagues/:id` (sample `/browse/leagues/cpl`), `/browse/search`, `/browse`, `/episodes/:id` (sample `/episodes/e03`), `/hosts/:id` (sample `/hosts/mateo-torres`), `/library`, `/player`, `/shorts/:id` (sample `/shorts/s04`), `/shorts`, `/shows/:id` (sample `/shows/hawks-film-room`), `/teams/:id` (sample `/teams/hawks`) | Confirms an unfollow (E3-1, PD-21) so a fan does not lose a team or show from the feed by a stray tap. Opened from a "Following" button or a ⋯ menu. | Approved 2026-12-04 |
<!-- foundry:built:end -->

## For DevOps

Provide a project Docker runner that can pull the configured image, or a shell runner with Node 24.22+ (Node 24 LTS), npm 11+, and Git 2.28+ on its path. The job needs access to the project's npm registry. It uses no service containers or project secrets. Allow about 1–2 minutes on a warm runner, plus download time on a cold cache.

A maintainer sets these project variables in **Settings → CI/CD → Variables**. Use type **Variable** and environment scope **All**. Make them available to the branches and merge requests the project checks.

- `FOUNDRY_RUNNER_TAG` is one tag supplied by the project's DevOps. GitLab creates pipelines for merge requests and default-branch pushes once the tag is set.
- `FOUNDRY_DEVELOPERS` is the comma-separated list of developer GitLab usernames used for role checks.
- `FOUNDRY_CI_IMAGE` is optional. Set it to a compatible Node image in the client's registry. The Docker default is `node:24.22.2`.
<!-- foundry:readme:end -->
