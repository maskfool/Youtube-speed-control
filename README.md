# YouTube Speed Control Chrome Extension

A lightweight Chrome extension that adds a transparent speed control overlay to YouTube videos. Simply hover over any YouTube video to see speed controls in the top-right corner - no more navigating through settings menus!

**Repository:** [https://github.com/maskfool/Youtube-speed-control](https://github.com/maskfool/Youtube-speed-control)

## Features

- **Transparent overlay** - Modern glassmorphism design that appears on hover
- **Quick speed control** - Change playback speed with a single click
- **Standard speeds** - 0.5x, 0.75x, 1x, 1.25x, 1.5x, 1.75x, 2x
- **Visual feedback** - Active speed is highlighted in red
- **Non-intrusive** - Only appears when hovering over the video

## Installation

1. **Download or clone this repository**
   ```bash
   git clone https://github.com/maskfool/Youtube-speed-control.git
   cd Youtube-speed-control
   ```

2. **Load the extension in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right)
   - Click "Load unpacked"
   - Select the `youtube-speed-control` folder

3. **Test it out**
   - Go to [YouTube](https://www.youtube.com)
   - Play any video
   - Hover over the video player
   - You should see speed controls appear in the top-right corner!

## How to Use

1. Navigate to any YouTube video
2. Hover your mouse over the video player
3. Speed control buttons will appear in the top-right corner
4. Click any speed button (0.5x, 0.75x, 1x, 1.25x, 1.5x, 1.75x, 2x) to change playback speed
5. The active speed will be highlighted in red

## Screenshot

<img width="2940" height="1330" alt="image" src="https://github.com/user-attachments/assets/ffe84604-b3c5-4302-b21a-81ae0614462f" />

## Project Structure

```
youtube-speed-control/
├── manifest.json          # Extension configuration (Manifest V3)
├── content.js            # Main logic - injects UI into YouTube
├── styles.css            # Transparent overlay styling
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # This file
```

## Technical Details

- **Manifest V3** - Uses Chrome's latest extension format
- **Vanilla JavaScript** - No frameworks, lightweight and fast
- **CSS3 Glassmorphism** - Modern transparent UI with backdrop-filter
- **SPA-aware** - Handles YouTube's single-page app navigation
- **MutationObserver** - Watches for video player changes

## How It Works

The extension works by:
1. Injecting a content script into YouTube pages
2. Detecting the video player element (`#movie_player`)
3. Creating a transparent overlay with speed buttons
4. Listening for hover events to show/hide controls
5. Updating video playback rate on button clicks

## Troubleshooting

- **Controls not appearing?** Make sure you're on a YouTube video page (not just youtube.com homepage)
- **Not working after YouTube update?** YouTube may have changed their DOM structure - check browser console for errors


