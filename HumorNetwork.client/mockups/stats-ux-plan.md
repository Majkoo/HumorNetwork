# HumorNetwork statistics UX plan

The **Data** tab answers “How is my model learning?” The **Statistics** page answers “What has it learned about my sense of humor?”

The main journey starts in **Scroll**. Open **Statistics**, browse **Best predictions**, **Best historical matches** or **Preference matrix**, then play a pair. Back returns to the same selection. **Back to scrolling** resumes the original session.

The mockups use illustrative scores. This plan follows the [local learning and privacy assumptions](../ZALOZENIA.md).

## Phase 1 — Make Statistics easy to find

[View the Scroll mockup with the Data tab open](claude-design-scroll-data.png)

- Add a bar chart icon in the Scroll header, immediately to the left of the panel toggle. Match the toggle's size and style. Give it a “Statistics” tooltip and accessible name. Keep it visible when the panel is collapsed.
- The header icon opens the full-page Statistics view. Pause playback, automatic advancement and reaction measurement while the user is away from Scroll.
- Offer **Back to scrolling** in the header. Restore the current image and sound, the selected panel tab and the panel's expanded or collapsed state.

**Ready when** the header icon works with the panel open or collapsed and a round trip preserves the current pair without recording a duplicate reaction.

## Phase 2 — Show predictions, historical matches and personal preferences

[View the ranking and preferences mockup](codex-design-stats.png)

- Open **Best predictions** by default. Rank image and sound combinations by predicted smile on a 0–5 scale. Feature the highest prediction and show the remaining pairs in compact rows.
- Show the image thumbnail, sound name and predicted score for each pair. Mark combinations the user has never seen together as **New pair**.
- In **Best historical matches**, group measured reactions by the exact image and sound. Show up to ten pairs, even before training. Count a measured zero and skip silent or unmeasured plays.
- Use the right panel for **Your preferences**. Rank images and sounds separately. For both preferences and historical matches, order by the average peak smile multiplied by `n / (n + 1)`, where `n` is the number of valid reactions. Display the measured average and the count.
- Keep predictions visually separate from recorded reactions. An unseen pair can have a prediction even when the user has encountered its image and sound only in other combinations.
- Before personalized predictions are available, explain that the model is still learning. Show any available reaction history and a **Continue scrolling** action.

**Ready when** users can tell which scores are forecasts, which come from their reactions and how much evidence supports each average.

## Phase 3 — Replay and link to an exact pair

[View the pair player mockup](codex-design-stats-pair.png)

- Add **Play pair** and **Copy link** to every ranked entry. The link identifies the image and sound, for example `/pair/1042/102777`. Keep personal scores and reaction history on the device.
- Open the selected image and sound together. Offer **Play again**, **Copy link** and **Next pair**. For a direct link, show a play button so the visitor can start the sound.
- Show the local model's prediction when available. For a new combination, label previous reactions to its individual components as coming from other pairs.
- Exclude deliberate replays from training by default. Repeated playback of a favorite should not skew recommendations.
- **Back to statistics** restores the previous view, selection and scroll position. A visitor opening a direct link can still play the pair without a trained model.

**Ready when** a copied link opens the exact same content on another device without exposing the sender's statistics, and repeated playback leaves the training sample count unchanged.

## Phase 4 — Compare combinations

[View the preference matrix mockup](codex-design-stats-matrix.png)

- Add **Preference matrix** alongside the two rankings. Use up to nine images as rows and nine sounds as columns.
- Show the predicted smile in each cell using both a number and a color. Mark unavailable predictions with a dash so they are distinct from a predicted zero.
- Selecting a cell updates the right panel with the image, sound, prediction, **Play pair** and **Copy link**.
- Explain the effect of changing one component. For example, “For this image, the model predicts a smile score 2.7 points higher with Vine Boom than with Huh?”

**Ready when** users can compare sounds for the same image, play a selected combination and return to the same cell.

## Phase 5 — Introduce Statistics after the first training session

After the first successful training run on this device, show a one-time, dismissible hint beside the chart icon. Keep Scroll running until the user chooses to open Statistics.

> **I'm starting to understand your sense of humor!**
>
> See what I think will make you laugh most.
>
> **View predictions →**

**Ready when** the hint opens **Best predictions**, never interrupts playback and stays dismissed across sessions. The header icon remains available.
