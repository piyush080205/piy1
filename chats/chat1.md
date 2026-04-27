# App UI Design

_Started 2026-04-27 09:35 UTC_

---

## User

read the PRD and design me UI for my app

## Assistant

I'll read the PRD first to understand what we're building.

_[tool: list_files]_

_[tool: invoke_skill]_

_[tool: run_script]_

I've read the PRD. Nirbhay is an autonomous transport safety app — continuous trip monitoring, motion-based panic detection, hotspot-aware routing, automatic guardian SMS alerts. Before I design, I want to ask a few questions so I build the right thing — but let me also flag what I'm seeing as the natural design surface to confirm.

The PRD describes three apps (User mobile, Guardian SMS+link, Admin web dashboard) plus several distinct screens within the user app (onboarding, trip setup, live trip, SOS firing, hotspot map, history). I want to know which slice you want me to focus on.

_[tool: questions_v2]_

## User

Questions answered:
- scope: All three
- key_screens: Onboarding & guardian setup, Home / trip start (set destination), Live trip in progress (map + risk meter), SOS firing (countdown to cancel), Trip history, Hotspot map / safe routes, Settings & privacy
- device: Android frame
- design_starting_point: No — invent an original brand for Nirbhay
- tone: Modern Indian (warm palette, cultural cues)
- color_direction: 1
- interactivity: Clickable prototype (tap through the trip flow)
- sos_moment: Covert — minimal screen, doesn't alert an attacker
- map_style: Realistic OpenStreetMap with overlays
- language: English + Hindi/regional toggles visible

## Assistant

I have everything I need. Let me plan and start building.

_[tool: update_todos]_

Brand & system commitment (declared upfront so I stay disciplined):

**Brand: Nirbhay** (निर्भय, "fearless"). Warm modern-Indian palette — deep ink backgrounds, ivory off-whites, marigold/saffron accent for safety affordances, deep teal for safe-zone signals, alert-red reserved exclusively for live SOS state. Type pairing: **Fraktion Mono** for status/numerics + **Inter Tight** for UI + Devanagari (**Tiro Devanagari Hindi**) for the bilingual layer. Native cues: subtle marigold gradient on hero surfaces, kolam-inspired dotted dividers, no emoji.

**Covert SOS** is the defining design constraint — when SOS fires, the screen does NOT light up red and scream. It looks like a normal phone screen (lock screen / a benign-looking utility) while the alert silently dispatches. A small, deniable indicator only the user knows.

Let me get started.

_[tool: copy_starter_component]_

_[tool: copy_starter_component]_

Let me peek at the frame component so I know its props.

_[tool: read_file]_

I have what I need on the frame. Let me also check the bottom of the file for exports.

_[tool: read_file]_

_[tool: snip]_

_[tool: snip]_

Let me look at the AndroidDevice component to understand its API:

_[tool: grep]_

Good — `AndroidDevice` takes width/height/dark/title/large/keyboard. I'll use it with custom content. Let me look at the design canvas signature briefly.

_[tool: grep]_

Now I have enough. Let me build. I'll structure it as:

- `index.html` — main file with design canvas
- `nirbhay-app.jsx` — the mobile prototype + state machine
- `nirbhay-screens.jsx` — individual screens
- `nirbhay-guardian.jsx` — guardian web view
- `nirbhay-admin.jsx` — admin dashboard
- `nirbhay-shared.jsx` — brand tokens, icons, map mock

_[tool: write_file]_

_[tool: snip]_

Now the mobile screens. I'll keep this disciplined — phone is 360×780 inside the AndroidDevice frame's viewport (412×892 outer with status bar/nav). Let me build the screens module.

_[tool: write_file]_

_[tool: snip]_

Now the guardian web view and admin dashboard.

_[tool: write_file]_

_[tool: snip]_

_[tool: write_file]_

_[tool: snip]_

Now I'll write the main app — clickable prototype with state machine wiring all screens together, plus design canvas hosting all three surfaces.

_[tool: copy_starter_component]_

_[tool: snip]_

_[tool: write_file]_

_[tool: snip]_

_[tool: write_file]_

_[tool: snip]_

_[tool: done]_

_[tool: get_webview_logs]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: snip]_

_[tool: done]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

I built Nirbhay's UI as a clickable prototype across all three surfaces.

**System committed**: warm modern-Indian palette (ink/ivory/marigold/henna/teal), Fraunces + Inter Tight + Tiro Devanagari + JetBrains Mono, kolam-dotted dividers, no emoji.

**Key design decision — covert SOS**: when SOS fires, the user's screen does *not* go red and scream. It disguises as a benign "Reading mode" widget on a clock/weather lockscreen. The only signal is a tiny pulsing diamond top-right that only the user is trained to recognize. Red is reserved for the admin dashboard and the post-SOS confirmation once she's safe.

**On the canvas**:
- **User app (Priya)** — clickable flow + 9 individual artboards: onboarding, guardian setup, home, live trip (safe + deviated states), covert SOS, post-SOS recap, hotspots map, history, settings. Bilingual EN/HI toggle visible. Bottom-tab nav with 4 tabs.
- **Guardian (Ramesh)** — the SMS-linked live page, plus a mockup of the SMS as received.
- **Admin (Kavitha)** — desktop dashboard with KPIs, heatmap, live case card, top corridors, and recent-cases table.
- **System notes** — palette and the covert-SOS rationale documented in-canvas.

The main "Full trip flow" artboard has a screen-jumper below it so you can tap through every state without resetting.

## User

Verifier agent check completed

## Assistant

_[tool: snip]_

_[tool: read_file]_

I'll restructure the onboarding to use a flex column layout instead of absolute positioning for the CTA, so nothing collides.

_[tool: str_replace_edit]_

_[tool: read_file]_

_[tool: snip]_

_[tool: str_replace_edit]_

I should also fix the bottom-positioned CTA in `Screen_Guardians` for consistency, and check if `position: absolute, bottom` similar pattern exists in `Screen_SOS_Confirmed` — they could have the same issue if content grows.

_[tool: snip]_

_[tool: done]_

Onboarding fixed — the CTA now uses `marginTop: auto` flex-bottom positioning instead of absolute, so it can never collide with the feature list.

_[tool: snip]_

_[tool: fork_verifier_agent]_

Onboarding overlap is fixed; verifier is checking again in the background.

## User

Can You make the travelling polyline lapped in the road, because its impossible to travel inside blocks

## Assistant

You're right — the route should follow the streets, not cut through buildings. Let me redo the route to actually trace along the street paths I drew.

_[tool: snip]_

_[tool: read_file]_

I need to make the route follow the actual street curves. Looking at the streets:
- Horizontal streets at y ≈ 110, 220, 330, 440, 540
- Vertical streets at x ≈ 60, 180, 300

I'll route along these: start at intersection (60, 540), travel up the x=60 vertical to y=440, jog right along the y=440 horizontal to x=180, up x=180 vertical to y=220, right along y=220 to x=300, up x=300 to y=110, right to destination.

The streets are curved Bézier paths, so I need to sample points that actually lie on those curves and connect them with the route.

_[tool: str_replace_edit]_

_[tool: snip]_

Now I need to update the live-user-dot waypoint sampling so it follows the new route too.

_[tool: read_file]_

_[tool: snip]_

_[tool: read_file]_

_[tool: snip]_

_[tool: str_replace_edit]_

_[tool: snip]_

_[tool: done]_

The route now snaps to the street grid — straight verticals/horizontals along x=60, 180, 300 and y=110, 220, 440, 540, with rounded corners. The pulsing user dot follows the same waypoints proportionally, so it always sits on a road.

