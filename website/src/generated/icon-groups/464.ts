import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { StretcherIcon } from "iconkit/icons/StretcherIcon";
import { StrikethroughIcon } from "iconkit/icons/StrikethroughIcon";
import { StripeIcon } from "iconkit/icons/StripeIcon";
import { StripeSIcon } from "iconkit/icons/StripeSIcon";
import { StroopwafelIcon } from "iconkit/icons/StroopwafelIcon";
import { StubberIcon } from "iconkit/icons/StubberIcon";
import { StudiovinariIcon } from "iconkit/icons/StudiovinariIcon";
import { StumbleuponCircleIcon } from "iconkit/icons/StumbleuponCircleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "StretcherIcon": StretcherIcon,
  "StrikethroughIcon": StrikethroughIcon,
  "StripeIcon": StripeIcon,
  "StripeSIcon": StripeSIcon,
  "StroopwafelIcon": StroopwafelIcon,
  "StubberIcon": StubberIcon,
  "StudiovinariIcon": StudiovinariIcon,
  "StumbleuponCircleIcon": StumbleuponCircleIcon,
};
