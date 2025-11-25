import { useState, useEffect } from "react";

export interface Priority {
  id: string;
  text: string;
  completed: boolean;
}

const MAX_PRIORITIES = 3;

export function usePriorities() {
  const [priorities, setPriorities] = useState<Priority[]>(() => {
    try {
      const stored = localStorage.getItem("zen_priorities");
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Failed to parse priorities from local storage", e);
      return [];
    }
  });

  const [isVisible, setIsVisible] = useState(() => {
    try {
      const stored = localStorage.getItem("zen_priorities_visible");
      return stored !== null ? JSON.parse(stored) : true;
    } catch (e) {
      return true;
    }
  });

  useEffect(() => {
    localStorage.setItem("zen_priorities", JSON.stringify(priorities));
  }, [priorities]);

  useEffect(() => {
    localStorage.setItem("zen_priorities_visible", JSON.stringify(isVisible));
  }, [isVisible]);

  const addPriority = (text: string) => {
    if (priorities.length >= MAX_PRIORITIES) return;

    const newPriority: Priority = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setPriorities([...priorities, newPriority]);
  };

  const togglePriority = (id: string) => {
    setPriorities(
      priorities.map((p) =>
        p.id === id ? { ...p, completed: !p.completed } : p
      )
    );
  };

  const removePriority = (id: string) => {
    setPriorities(priorities.filter((p) => p.id !== id));
  };

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  const canAddMore = priorities.length < MAX_PRIORITIES;

  return {
    priorities,
    isVisible,
    addPriority,
    togglePriority,
    removePriority,
    toggleVisibility,
    canAddMore,
    maxPriorities: MAX_PRIORITIES,
  };
}
