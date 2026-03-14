# Reddit Post Organizer

A lightweight, local-only browser extension that automatically organizes your saved Reddit posts into folders based on their subreddit.

## Features
- Automatically detects when you save a Reddit post on the new Reddit UI.
- Sorts the saved post into a subreddit-specific folder inside the extension's local storage.
- Prevents duplicate saves.
- Provides a clean, fast popup UI to view your saved posts.
- Runs entirely locally. No tracking, analytics, or external APIs.

## Installation Instructions

### Google Chrome
1. Download or clone this repository to your local machine.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Toggle on **Developer mode** in the top right corner.
4. Click the **Load unpacked** button in the top left.
5. Select the `Reddit browser extension` folder.
6. The extension is now installed! Pin it to your toolbar by clicking the puzzle piece icon.

### Microsoft Edge
1. Download or clone this repository to your local machine.
2. Open Edge and navigate to `edge://extensions/`.
3. Toggle on **Developer mode** in the bottom left or top right corner.
4. Click the **Load unpacked** button.
5. Select the `Reddit browser extension` folder.
6. Pin the extension to your toolbar.

### Brave Browser
1. Download or clone this repository to your local machine.
2. Open Brave and navigate to `brave://extensions/`.
3. Toggle on **Developer mode** in the top right corner.
4. Click the **Load unpacked** button.
5. Select the `Reddit browser extension` folder.
6. Pin the extension to your toolbar.

## Testing Instructions
1. Go to [Reddit.com](https://www.reddit.com) in your browser.
2. Find any post and click the **Save** button (usually hidden under the three dots `...` or directly on the post actions bar).
3. Open the extension popup by clicking its icon in the browser toolbar.
4. You should see a new "folder" with the subreddit's name (e.g., `r/programming`) and the count of saved posts.
5. Click on the folder to expand it and see the links to your saved posts. Clicking a link will take you to the post.

## Troubleshooting
**Reddit UI Changes:**
Reddit frequently updates its user interface (e.g., changing from `shreddit-post` to something else). If the extension stops working:
- Ensure you are on the new Reddit design (the extension currently targets `<shreddit-post>` tags which are standard on the modern UI).
- If the "Save" button HTML structure changes, the `content.js` file may need an update. Check if the save button or the post container tags have changed their names by inspecting them using Developer Tools (`Right Click -> Inspect`). Update the selector queries in `content.js`.

**Post Not Saving:**
- Make sure the page finished loading. 
- Try refreshing the page if the save didn't register.
- Open the extension popup. Sometimes it takes a split second to save to `chrome.storage`. (Try right-clicking the popup and hit 'Inspect', then go to Application -> Local Storage to view raw data).

## How to Update the Extension
If you modify the extension code (like updating `content.js` for UI changes):
1. Go to your extensions page (`chrome://extensions/`, `edge://extensions/`, etc.).
2. Click the **reload symbol** (circular arrow) on the Reddit Post Organizer extension card.
3. Refresh any open Reddit tabs for the changes to take effect.
