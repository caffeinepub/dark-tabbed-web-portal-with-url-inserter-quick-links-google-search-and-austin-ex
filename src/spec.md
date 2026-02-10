# Specification

## Summary
**Goal:** Create a dark, tabbed single-page web portal with an in-app URL/web viewer, quick links, a Google search panel, and an “Austin Executor” section featuring a full-screen galaxy animated background—without logins, persistence, or downloads.

**Planned changes:**
- Implement an in-app tabbed interface with panels for Home, Google, Quick Links, and Austin Executor (no full-page redirects).
- Add a URL inserter (address bar) that attempts to open entered URLs inside an in-app web view panel; validate URLs and show English validation messages.
- Detect/handle embed-blocked destinations by showing an error state plus an “Open in new tab” fallback button.
- Build a Quick Links panel (YouTube, Discord, TikTok, Roblox) that loads destinations in the in-app web view with the same embed fallback behavior.
- Create a Google tab with a search input and results link-out; attempt an embedded view when possible, otherwise show a friendly fallback with “Open Google in new tab.”
- Apply a consistent dark, space/galaxy-inspired visual theme across the app, avoiding blue/purple as primary accents.
- Add an “Austin Executor” tab with a full-viewport galaxy animated GIF background and readable foreground content.
- Ensure no authentication is present, no browsing data is persisted across sessions, and no file downloads/saves are implemented.
- Include required static image assets in `frontend/public/assets/generated` and reference them directly from the frontend bundle.

**User-visible outcome:** Users can switch between tabs without leaving the site, enter or select URLs to view inside the app when embeddable (or open them in a new browser tab when blocked), search Google without any login requirement, and view an Austin Executor page with a dark galaxy animated background.
