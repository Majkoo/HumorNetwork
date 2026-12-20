1. (low prio). remove i18n completely
2. (low prio). remove all polish from the app - translate every text into english
3. adjust to phone (scroll page - swiping, etc)
4. on scroll, data display - animate the neural network changes by adding small floating numbers that influenced the weight within the display
5. on scroll/stats - make the entries in right pane a litle less high - we want to avoid scrollable sidebar
6. (low prio). make the UI less vibe-coding looking (needs more specs - a good start is the UI_RULES.md file). Also, I need to dump this ocean od CSS and make the app use just built in classes, & adjust the theme.
7. make a homepage - that explains the application, with an extra effort highlighting that everything happens on the clients side, including model storage. This should be readable to both technical and non technical people - recruiters should know whats going on in this app. Focus: Transparency, app goal, readibility. Maybe some demo on the homepage or so.
8. ability to reset the model - probably somewhere in /stats - like another "danger zone" pane or so
9. When going onto "stats" - if there is little data, the app should tell the user that there is very little data saved and the predictions are not that good.
10. [x] Double-click a cell in the preference matrix to play the pair immediately.
11. [x] Give Statistics separate routes for `/stats/predictions`, `/stats/historical` and `/stats/preferences`.
12. Have a good README.MD, focusing on the same thing as the homepage (see 7)
13. [x] Document the [user interface](docs.md) and [technical decisions](technical-decisions.md) in English.
14. [x] Link the development rules from [AGENTS.md](AGENTS.md).

Once the app is ready-ish;

- create HumorNetwork.Infra csproj
- create bicep templates for CDN and the UI (I need to take a decision if I even need cdn for those files - maybe its fine just storing them in /public directory)
- create CI/CD pipeline for that
- focus: Costs as low as possible - maybe I can have just a single static web page hosting