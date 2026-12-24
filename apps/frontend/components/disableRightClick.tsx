"use client";

import { useEffect, useRef } from "react";
import { toast } from "@/components/ui/toast";

export default function DisableRightClick() {
  const activeToastId = useRef<string | null>(null);

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();

      // Close the previous toast if the user right-clicks repeatedly
      if (activeToastId.current) {
        toast.close(activeToastId.current);
      }

      const id = toast.add({
        title: "Right-click disabled",
        description: "Context menu is disabled on this page.",
        actionProps: {
          children: "Dismiss",
          onClick() {
            toast.close(id);
            activeToastId.current = null;
          },
        },
      });

      activeToastId.current = id;
    };

    document.addEventListener("contextmenu", handleContextMenu);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  return null;
}
