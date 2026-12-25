import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ScribdIcon } from "iconkit/icons/ScribdIcon";
import { ScrollIcon } from "iconkit/icons/ScrollIcon";
import { ScrollOldIcon } from "iconkit/icons/ScrollOldIcon";
import { ScrollTorahIcon } from "iconkit/icons/ScrollTorahIcon";
import { ScrubberIcon } from "iconkit/icons/ScrubberIcon";
import { ScytheIcon } from "iconkit/icons/ScytheIcon";
import { SdCardIcon } from "iconkit/icons/SdCardIcon";
import { SdCardsIcon } from "iconkit/icons/SdCardsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ScribdIcon": ScribdIcon,
  "ScrollIcon": ScrollIcon,
  "ScrollOldIcon": ScrollOldIcon,
  "ScrollTorahIcon": ScrollTorahIcon,
  "ScrubberIcon": ScrubberIcon,
  "ScytheIcon": ScytheIcon,
  "SdCardIcon": SdCardIcon,
  "SdCardsIcon": SdCardsIcon,
};
