# Instant View — Standalone Social App Demo

Instant View is an original responsive social-media front-end built with **HTML5, CSS3, and vanilla JavaScript**. It keeps the working social interactions from the earlier prototype but uses a completely different visual system, navigation placement, page hierarchy, terminology, and color palette so it does not present itself as an Instagram duplicate.

> **Demo safety:** Instant View is an original demo brand. Authentication is local to the browser. Do not enter real service credentials.

## Run

Extract the ZIP and open:

```text
index.html
```

No React, Node.js, npm, backend, API keys, or external database are required.

## Demo login

```text
Username: areeb.khan
Password: demo123
```

## Original Instant View design system

- Floating **top app bar** on desktop instead of a fixed Instagram-style left rail.
- Desktop navigation order: **Stream, Discover, Publish, Clips, Chat, Find, Alerts, My Space, Controls**.
- Mobile uses a **floating dark dock** with a raised gradient Publish action.
- Brand palette uses **violet, teal, navy, warm amber, and cool neutral surfaces**.
- Home begins with a branded welcome panel and action buttons rather than opening directly into an Instagram-style feed.
- “Stories” are presented as larger rectangular **Moments** cards instead of circular gradient rings.
- Desktop Stream updates use an editorial **split-card layout**: media on the left and interaction/caption panel on the right.
- Discover uses a mixed editorial board with topic chips instead of a standard Instagram Explore placement.
- Clips appear as a multi-card studio on desktop and a vertical viewer on mobile.
- Search and Alerts are centered workspaces rather than left-side drawers.
- Chat is contained in a rounded workspace with a distinct active-conversation treatment.
- Profile is a dashboard with rectangular avatar treatment, stat chips, rectangular collections, and a four-column desktop gallery.
- Settings is renamed **Controls & preferences** and uses dedicated Account, Privacy, and Alerts sections.
- Login uses a product-landing split layout rather than an Instagram login page arrangement.

## Main pages

- `home.html` — Stream
- `explore.html` — Discover
- `create.html` — Publish
- `reels.html` — Clips
- `messages.html` — Chat
- `search.html` — Find
- `notifications.html` — Alerts
- `profile.html` — My Space
- `saved.html` — Keeps
- `settings.html` — Controls & preferences
- `edit-profile.html` — Edit Space
- `post.html` — Update detail
- `story.html` — Moment viewer
- `followers.html` / `following.html` — connections and following

## Working features

- Local demo login / signup / logout and protected pages.
- Password masking plus Show/Hide controls.
- Like/reaction state and counts persist.
- Keep/unkeep state stays synchronized with Keeps.
- Connect/unconnect relationships update throughout the UI.
- Connection counts derive from the shared relationship state.
- Publish multiple updates.
- Multi-photo updates with up to 10 images and carousel controls.
- Add photo/video/text Moments with simulated 24-hour expiration.
- Search people.
- Persistent local chats and post sharing into conversations.
- Comments persist locally and update counts.
- Profile editing updates the shared identity.
- Controls for privacy, alerts, activity status, theme, and local data reset.
- Local video Clips.
- Responsive layouts for desktop, tablet, and mobile.

## State and storage

Instant View uses a shared browser state stored under `nivoraAppStateV1`. The theme preference uses `nivoraDark`. Uploaded demo media is compressed where practical before being stored.

## Assets

All sample avatars, images, Story/Moment media, videos, favicon, and the Instant View wordmark are local files inside `assets/` so the demo works without remote media URLs.

## Notes

This project is a standalone educational/portfolio demo and is not affiliated with Instagram, Meta, or any other social platform.
