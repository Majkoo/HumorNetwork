1. [x] Remove i18n and use English throughout the application.
2. [x] Translate all remaining Polish text in the app into English.
3. [x] Adapt Scroll for phones with swipe-up navigation and a slide-out Settings and Data drawer.
4. [x] Animate output weight changes with floating numbers in the Scroll Data network diagram.
5. [x] Make the Statistics sidebar rows more compact so both top lists fit without scrolling on laptop screens.
6. (low prio). make the UI less vibe-coding looking (needs more specs - a good start is the UI_RULES.md file). Also, I need to dump this ocean od CSS and make the app use just built in bootstrap classes, & adjust the theme.
7. make a homepage - that explains the application, with an extra effort highlighting that everything happens on the clients side, including model storage. This should be readable to both technical and non technical people - recruiters should know whats going on in this app. Focus: Transparency, app goal, readibility. Maybe some demo on the homepage or so.
8. [x] Reset the local model and reaction history from the Danger zone page in Statistics.
9. [x] Warn users in Statistics when there are too few measured reactions for reliable predictions.
10. [x] Double-click a cell in the preference matrix to play the pair immediately.
11. [x] Give Statistics separate routes for `/stats/predictions`, `/stats/historical` and `/stats/preferences`.
12. Have a good README.MD, focusing on the same thing as the homepage (see 7)
13. [x] Document the [user interface](docs.md) and [technical decisions](technical-decisions.md) in English.
14. [x] Link the development rules from [AGENTS.md](AGENTS.md).
15. [x] Remove account and admin features, keeping Home, Scroll and About.

Once the app is ready-ish;

- create HumorNetwork.Infra csproj
- create bicep templates for CDN and the UI (I need to take a decision if I even need cdn for those files - maybe its fine just storing them in /public directory)
- create CI/CD pipeline for that
- focus: Costs as low as possible - maybe I can have just a single static web page hosting