# Zen Mode - Productivity Web App

A minimal, calming productivity dashboard with ambient backgrounds that change based on weather and time of day.

## Features

- **Ambient UI**: Dynamic gradients that adapt to current weather conditions and time of day
- **Time & Weather Widget**: Real-time clock and weather information
- **Priorities**: Manage up to 3 priorities at a time to stay focused
- **Pomodoro Timer**: Customizable focus and break times
- **Mindful Interruptions**: Periodic reminders to stretch, hydrate, and take breaks
- **YouTube Integration**: Play music/playlists without watching videos

## Getting Started

### Prerequisites

- Node.js installed on your system
- OpenWeatherMap API key (free at [openweathermap.org](https://openweathermap.org/api))

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open your browser and navigate to the local development URL

### First-Time Setup

1. When you first open the app, you'll be prompted to enter your OpenWeatherMap API key
2. Allow location access when prompted to enable weather features
3. Grant notification permissions for Pomodoro timer alerts (optional)

## Usage

### Priorities

- Add up to 3 priorities at a time
- Check off completed items
- Remove items to make room for new priorities
- Toggle visibility with the Show/Hide button

### Pomodoro Timer

- Click the timer icon in the bottom-right corner to expand
- Customize focus and break times in Settings
- Start/pause/reset as needed
- Notifications will alert you when time is up

### YouTube Player

- Click the YouTube icon in the bottom-right corner
- Paste any YouTube video or playlist URL
- Control playback without displaying the video

### Mindful Interruptions

- Gentle reminders appear every 30 minutes by default
- Snooze for 10 minutes or dismiss
- Messages remind you to stretch, hydrate, and take breaks

## Data Persistence

All your settings and data are stored locally in your browser:

- Priorities
- Pomodoro settings
- YouTube URLs
- Weather API key
- Interruption preferences

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technologies

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- OpenWeatherMap API
- YouTube IFrame API
