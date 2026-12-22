# HumorNetwork UI guide

HumorNetwork pairs an image with a sound and learns which combinations tend to make you smile. **Data** explains the current prediction for each pair. **Statistics** lets you compare the model's predictions with your past reactions and replay any pair.

## First run

1. The home page shows four simulated reactions and sample weight changes. The demo uses no camera and saves nothing. With reduced motion enabled, the browser shows a still image. Choose **Open feed** to begin a real session. The face model starts downloading as you enter. If your browser confirms camera access, the camera starts automatically and you can skip step 2.
2. On **Before you start**, choose **Enable camera to continue** and allow access. The first download takes about 7 MB. Center your face and try the **SMILE** meter, then choose **Start teaching my model**. A neutral face counts as ready. Practice scores are discarded. Camera access is required to start. If setup fails, check site permissions and choose **Try again**.
3. Swipe up over the image, choose **Next** or press **Space** to finish the current image and load another. Short drags, horizontal swipes and two-finger gestures leave the current pair in place. Space leaves focused controls such as buttons and sliders alone.
4. Open **Data** in the side panel to compare the prediction with your strongest smile so far. After the third image, a one-time tip lets you open **Data** directly unless you already visited it. The first training run needs **20 completed, measured reactions**. Twenty clicks alone may produce fewer samples.
5. Choose the **Statistics** bar chart in the header. After the first training run, a one-time **View predictions** hint also points here. Close it with the × button or **Esc**.

To try a comparison, open **Preference matrix**, select two scores in the same row, then double-click the one you want to hear. **Back to statistics** returns to the selected cell. **Back to feed** resumes the original image.

## Navigation

| Destination | How to get there | What happens |
| --- | --- | --- |
| Home | Brand link or `/` | Opens the landing page. Leaving the Feed session ends the current exposure. |
| About | **About** in the Home header or `/about` | Gives a short overview of HumorNetwork and local learning. |
| Feed | `/feed` | Starts the camera when permission is granted. Otherwise it opens setup. Returning from Statistics resumes the current session once detection is ready. |
| Camera setup | `/feed/setup` | Check your camera and try the smile meter. Start the feed when your face is detected. |
| [Statistics](#statistics) | Header chart, `/stats` or `/feed/stats` | Opens `/stats/predictions`. Visiting any Statistics view pauses the current run and releases the camera. |
| [Pair player](#playing-and-sharing-a-pair) | **Play pair**, a matrix double-click or `/pair/{imageId}/{soundId}` | Opens a specific image and sound. Direct visits to the player or Statistics leave the camera off. |

Use the panel icon beside the chart to open **Settings** and **Data**. On phones the panel starts closed and slides in from the right. Tap **×**, tap the dimmed area or press **Esc** to close it. Scrolling inside the drawer leaves the current pair in place.

On desktop the panel starts open and can be collapsed independently. An in-app trip to Statistics and back preserves the current item, selected panel tab and desktop panel state. The phone drawer closes on navigation. The browser checks camera permission again on return.

Feed settings live in the side panel. Unknown addresses, including the former `/login` and `/settings` links, redirect to Home.

## Settings

The panel opens on **Settings**. Changes are saved for this browser profile when storage is available.

### Choosing content

| Control | Default | Effect on the next selection |
| --- | --- | --- |
| Discovery / Familiar | 45% / 55% | After the first 20 measured samples, sets the chance of seeking new content. Familiar images can appear with sounds you have never heard with them. |
| Target smile | All | At the far left, the score has no influence on the choice. Move right to target 0–5 in increments of 0.1. Zero is a real target. |

A target of **4.0** favors a prediction of **3.9** over **5.0** when both are candidates. It cannot guarantee a particular reaction. Discovery may offer only one pair, and Feed can fall back to new content when familiar items are unavailable. The percentages describe chances over many selections. Neither slider changes the Statistics rankings.

### Audio and video

- **Audio** starts at 20% volume with **Balance volume across clips** enabled. The speaker button mutes or restores the previous audible level. At zero volume the next selection is image-only. Leveling reduces loudness differences between clips.
- The feed requires camera access. Leave the feed to stop capture and smile detection. The app requests video only.
- **Show camera preview** controls visibility. Use the minus button to minimize the preview and the small camera button to restore it. **Measurement continues while minimized.** The red dot indicates an active camera.
- **Mirror preview**, **Show face contours** and **Show smile score** change the preview. Hiding the face outline or the five-segment meter leaves measurement active. All video switches start on.

## Data

The camera meter shows the current smile on a 0–5 scale. **Prediction vs. reaction** compares the estimate made before viewing with the **highest** reading since the image loaded. A smile score is an approximate signal of amusement.

For example, if the prediction is 3.2 and the meter moves from 1.0 to 4.1 and back to 2.0, the peak stays at 4.1. The absolute error is 0.9. **Next** saves that result. Opening Statistics pauses the measurement, so the unfinished item is still absent from the totals.

### Reading the network

**Your network** shows which predictor supplied the current score. The baseline uses past averages while the network warms up or when an input is unfamiliar. A trained model can still use the baseline for a new image. Without a usable prediction the diagram stays inactive.

- The three groups represent the **image**, **sound** (or silence) and their **interaction**. Each signed number shows how much the prediction changes when that group's contribution is included. These numbers do not add up to the final score.
- Green lines indicate an increase and red lines a decrease. Thicker lines indicate a larger effect. Brighter dots indicate stronger activation within a group.
- After training, watch for small numbers floating below each group. Each one shows the change in the highlighted dot's output weight since the start of that training run. Green means the weight increased and red means it decreased. These changes are in weight units, separate from the group's effect in smile points.
- Hover over, focus or select a dot to inspect its activation, output weight and any available weight change. These details remain available with reduced motion enabled. Press **Esc** to dismiss the detail or use the information button for the legend.

**Training** shows the number of usable samples and progress toward the next update. After the initial 20, the model normally updates every 5 new samples. The small chart plots recent absolute errors from oldest to newest. The mean absolute error (MAE) averages up to 20 comparable predictions, including baseline estimates. Lower values mean closer predictions on those examples.

## Statistics

Each view has its own address. You can bookmark it, reload it or use the browser's Back and Forward buttons to move between views. Opening a bookmark shows results from the current browser profile.

| View | Address |
| --- | --- |
| Best predictions | `/stats/predictions` |
| Best historical matches | `/stats/historical` |
| Preference matrix | `/stats/preferences` |
| Danger zone | `/stats/danger-zone` |

With 1–49 measured reactions, **Best predictions** and **Preference matrix** show a reminder that early predictions may be inaccurate. **Best historical matches** explains how a single smile can shift a short ranking. A measured zero counts. Skips without a measurement do not. The reminder disappears at 50 reactions, but prediction accuracy still depends on what the model has seen.

### Best predictions and Best historical matches

| View | What the score means | When it appears |
| --- | --- | --- |
| **Best predictions** | The model's current estimate for an image and a sound it has learned. **New pair** marks a combination you have yet to see in Feed. | Once the local model has learned both images and audible sounds. |
| **Best historical matches** | The average of the measured peak smiles for that exact combination, with its reaction count. | As soon as one completed image-and-sound pair has a measurement, even before training. |

Both lists highlight the first pair and show up to three results initially. Expand the list to see up to ten. Each row has **Play pair** and **Copy link** actions.

**Your preferences** shows the measured reaction count, average peak smile and up to three **Top images** and **Top sounds**. Image-only measurements contribute to the image and overall averages. The historical list and both top lists give more weight to repeated good results. Four reactions averaging 4.0 can outrank a single 5.0. The displayed numbers remain the actual averages.

### Preference matrix

**What works together?** compares up to nine images down the rows and nine sounds across the columns in one grid. The axes start with highly ranked items from your history and use available catalog items to fill gaps. Scroll the grid on smaller screens.

| Action | Result |
| --- | --- |
| Click a cell | Highlights its row and column and updates **Selected pair**. |
| Press **Tab** to enter the grid, then use the arrow keys | Moves the selection one cell at a time. Tab again to leave the grid. |
| Select another scored cell in the same row | **What changes with sound?** compares the two predictions for that image. With no previous comparable selection, it shows the largest available difference in the row. |
| Double-click a cell or choose **Play pair** | Opens that exact pair and starts sound when enabled. This works even for a cell marked **—**. |

Each cell shows a **prediction**. Use the **Lower / Higher** legend to interpret colors for this grid. **—** means no prediction is available. **0.00** is a valid score. The selected pair also has a copy-link button.

### Danger zone

Review the number of saved views and measured reactions, then choose **Reset model**. Before confirming, choose **Cancel**, press **Esc** or click outside the dialog to keep everything. Once the reset starts, the dialog stays open until it finishes. Confirming **Delete model and history** permanently removes the trained model, saved views and reactions from this browser profile. It also clears the rankings and discards any paused pair.

Camera, audio and recommendation settings stay unchanged. Choose **Open feed** to begin again. Training resumes after 20 new measured reactions.

## Playing and sharing a pair

**About this pair** shows the local prediction, the measured average for the exact pair and, when available, how each item performed in other combinations. **Next pair** follows the current ranking when available. It can suggest a catalog pair when no ranking is available.

- Opening a pair from Statistics starts audio after the image loads if sound is enabled. Choose **Play again** to repeat it. **Play with sound** uses the last audible level for this replay while Feed stays muted.
- **Copy link** shares the two media IDs. Someone opening the link sees the same media and presses **Play pair** to start audio. Any scores they see come from their own browser. Refreshing the player also waits for a click.
- **Back to statistics** returns to the view you started from, even after **Next pair**. Opening or reloading a pair link directly makes **Best predictions** the return destination.
- Replays leave the original run paused. They do not collect reactions or train the model.

## Missing results and recovery

| Symptom | What to check |
| --- | --- |
| No face or smile reading | Check camera permission, use HTTPS or localhost, and bring one face into view. A missing measurement is excluded from learning. A measured zero counts. |
| Progress appears stuck | Finish the item with **Next**. Without successful sound playback the app can still learn from the image, but it cannot count a reaction for the pair. |
| Predictions are empty | Check **Data** for training progress. Try more pairs with your camera and sound on. A newly added item can wait until the next training update. |
| Sound did not start | In Feed, check volume and choose **Next**. In the player, press the play button to retry. |
| A pair or ranking is unavailable | Use **Try again** where offered. A shared pair requires both IDs to remain in the catalog. Saved reactions can still appear in the historical view. |

Camera frames are processed locally. The app downloads media and face detection files. Reaction history, learned weights and settings stay in this browser profile for this site. Clearing site data can remove them. Using another browser, device or site address can open a different profile.

See [Technical decisions](technical-decisions.md) for the storage layout, scoring rules and model lifecycle.
