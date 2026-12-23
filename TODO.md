1. [x] Remove i18n and use English throughout the application.
2. [x] Translate all remaining Polish text in the app into English.
3. [x] Adapt Scroll for phones with swipe-up navigation and a slide-out Settings and Data drawer.
4. [x] Animate output weight changes with floating numbers in the Scroll Data network diagram.
5. [x] Make the Statistics sidebar rows more compact so both top lists fit without scrolling on laptop screens.
6a. [x] Replace custom CSS with built-in Bootstrap classes and the existing theme wherever possible, preserving the current design.
6b. [ ] (Low priority) Redesign the UI using [UI_RULES.md](ai-rules/UI_RULES.md) as a starting point. Define the visual direction and update the Bootstrap theme accordingly.
7. [x] Explain local learning, model storage and privacy on the homepage with an interactive smile demo.
8. [x] Reset the local model and reaction history from the Danger zone page in Statistics.
9. [x] Warn users in Statistics when there are too few measured reactions for reliable predictions.
10. [x] Double-click a cell in the preference matrix to play the pair immediately.
11. [x] Give Statistics separate routes for `/stats/predictions`, `/stats/historical` and `/stats/preferences`.
12. Have a good README.MD, focusing on the same thing as the homepage (see 7)
13. [x] Document the [user interface](docs.md) and [technical decisions](technical-decisions.md) in English.
14. [x] Link the development rules from [AGENTS.md](AGENTS.md).
15. [x] Remove account and admin features, keeping Home, Scroll and About.
16. [x] Replace the homepage slider with a four-scene GIF showing smile scores and model weight changes.
    The homepage looks good overall. I’d replace the current demo slider with a GIF showing the app in use in a small preview window. An image appears, the user smiles in the bottom-right corner, and numbers appear in the right panel to show the model learning. Repeat this for 3–5 images, with a different smile score each time.
17. [x] Add an optional camera setup and smile check before each new Scroll session.
18. [x] Rename Scroll to Feed and use /feed as the main route, keeping redirects for old bookmarks.
19. [x] Preload MediaPipe on feed entry and route users to /feed/setup when camera permission is missing or unknown.
20. [x] Rename the app to LocalHumorModel in the UI only.
21. [x] Replace vague scrolling prompts with clear instructions for teaching the model and opening the feed.
22. [x] Use Bootstrap Toast for the one-time Data tip and reuse Bootstrap navigation, progress bars, alerts and close buttons.
23. [x] Use Bootstrap Offcanvas for the mobile sidebar and Bootstrap Modal for model reset confirmation.
24. [x] Serve all feed images, sounds and catalogs from Angular public/content.
25. [x] Remove the standalone media server, Rider launch profiles and obsolete test build.

Once the app is ready-ish;

- [x] Create HumorNetwork.Infra.csproj and validate the Angular deployment package.
- [x] Define one Azure Static Web App on the Free plan for the UI and media using Bicep.
- [x] Build and test in GitHub Actions, create missing Azure Free hosting resources and deploy the verified site.
- [x] Link the GitHub Actions workflows folder in HumorNetwork.Infra.
- focus: Costs as low as possible - maybe I can have just a single static web page hosting
