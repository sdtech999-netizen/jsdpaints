"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/track";

/**
 * Sends one ViewContent event when a product or business plan page mounts.
 * Rendered by the page with the content identifiers.
 */
export function ViewContentTracker({
  contentType,
  contentId,
  contentName,
}: {
  contentType: "product" | "business_plan";
  contentId: string;
  contentName: string;
}) {
  useEffect(() => {
    trackEvent("ViewContent", {
      content_type: contentType,
      content_ids: [contentId],
      content_name: contentName,
    });
    // Mount-only: one event per page view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentId]);

  return null;
}
