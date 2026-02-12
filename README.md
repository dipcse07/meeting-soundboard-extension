# Meeting Soundboard Chrome Extension 🎵

A Chrome extension that lets you play sound effects during online meetings (Zoom, Google Meet, Teams, etc.) with customizable emoji-sound combinations!

## Features

- 🎹 **4 Built-in Sounds**: Applause, Cheers, Air Horn, Drumroll
- ✨ **Add Custom Sounds**: Upload your own MP3/WAV files with custom emojis
- 🎨 **Customizable Colors**: Pick colors for each sound button
- 🔊 **Volume Control**: Adjust volume directly from the popup
- 💾 **Persistent Storage**: Your custom sounds are saved locally

## Installation

### From Source (Developer Mode)

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top right)
4. Click **Load unpacked**
5. Select the `zoom_soundboard_extension` folder
6. The extension icon will appear in your toolbar!

## Usage

### Playing Sounds in Meetings

1. Click the extension icon to open the soundboard
2. In your meeting app (Zoom/Meet/Teams):
   - Click **Share Screen**
   - Select your **browser tab**
   - ✅ **Enable "Share computer audio"** (important!)
3. Click any sound button - everyone in the meeting will hear it!

### Adding Custom Sounds

1. Click the ⚙️ settings icon in the popup
2. Enter an emoji (e.g., 🔔, 😂, 🚀)
3. Enter a name for the sound
4. Pick a button color
5. Upload an audio file (MP3, WAV, OGG)
6. Click **Add Sound**

### Removing Sounds

1. Go to Settings (⚙️ icon)
2. Click the 🗑️ delete button next to any sound
3. Or click **Reset to Defaults** to restore original sounds

## Supported Meeting Platforms

| Platform | Audio Sharing Option |
|----------|---------------------|
| Zoom | Share Screen → Browser Tab → ✅ "Share computer sound" |
| Google Meet | Present → Chrome Tab → ✅ "Share tab audio" |
| Microsoft Teams | Share → Window → ✅ "Include computer sound" |
| Webex | Share Content → Browser Tab → ✅ "Share computer audio" |
| Discord | Share Screen → ✅ Enable "Sound" toggle |

## Files Structure

```
zoom_soundboard_extension/
├── manifest.json      # Extension configuration
├── popup.html         # Main popup UI
├── popup.css          # Popup styles
├── popup.js           # Popup logic
├── options.html       # Settings page
├── options.css        # Settings styles
├── options.js         # Settings logic
├── sounds/            # Built-in sound files
│   ├── crowd_applause.mp3
│   ├── crowd_cheer.mp3
│   ├── air_horn.mp3
│   └── drumroll.mp3
└── icons/             # Extension icons
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## License

MIT License - Feel free to use and modify!
