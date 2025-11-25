import { useState, useEffect } from "react";

const INTERRUPTION_MESSAGES = [
  "Stand up and do 10 squats",
  "Walk around the room for 2 minutes",
  "Do a quick plank (30 seconds)",
  "Touch your toes and hold for 15s",
  "Do 5 pushups (desk or floor)",
  "Roll your neck and shoulders",
  "Go fill up your water bottle",
  "Look out a window at something far away",
  "Stretch your arms above your head",
  "Do a quick wrist stretch sequence",
];

const DEFAULT_INTERVAL = 45; // minutes

export function useMindfulInterruptions() {
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);
  const [isEnabled, setIsEnabled] = useState(true);
  const [intervalMinutes, setIntervalMinutes] = useState(DEFAULT_INTERVAL);

  useEffect(() => {
    const stored = localStorage.getItem("zen_interruptions_enabled");
    if (stored !== null) {
      setIsEnabled(JSON.parse(stored));
    }

    const storedInterval = localStorage.getItem("zen_interruptions_interval");
    if (storedInterval) {
      setIntervalMinutes(JSON.parse(storedInterval));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "zen_interruptions_enabled",
      JSON.stringify(isEnabled)
    );
  }, [isEnabled]);

  useEffect(() => {
    localStorage.setItem(
      "zen_interruptions_interval",
      JSON.stringify(intervalMinutes)
    );
  }, [intervalMinutes]);

  useEffect(() => {
    if (!isEnabled) return;

    const showInterruption = () => {
      const randomMessage =
        INTERRUPTION_MESSAGES[
          Math.floor(Math.random() * INTERRUPTION_MESSAGES.length)
        ];
      setCurrentMessage(randomMessage);
    };

    const timer = window.setInterval(
      showInterruption,
      intervalMinutes * 60 * 1000
    );

    return () => clearInterval(timer);
  }, [isEnabled, intervalMinutes]);

  const dismiss = () => {
    setCurrentMessage(null);
  };

  const snooze = (minutes: number) => {
    setCurrentMessage(null);
    window.setTimeout(() => {
      const randomMessage =
        INTERRUPTION_MESSAGES[
          Math.floor(Math.random() * INTERRUPTION_MESSAGES.length)
        ];
      setCurrentMessage(randomMessage);
    }, minutes * 60 * 1000);
  };

  const toggleEnabled = () => {
    setIsEnabled(!isEnabled);
  };

  const updateInterval = (newInterval: number) => {
    setIntervalMinutes(newInterval);
  };

  return {
    currentMessage,
    isEnabled,
    interval: intervalMinutes,
    dismiss,
    snooze,
    toggleEnabled,
    updateInterval,
    // Add these so we can use them in the UI if we want to show settings later
    toggleLabel: isEnabled
      ? "Disable Movement Alerts"
      : "Enable Movement Alerts",
  };
}
