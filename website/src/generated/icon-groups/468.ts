import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SwapArrowsIcon } from "iconkit/icons/SwapArrowsIcon";
import { SwapIcon } from "iconkit/icons/SwapIcon";
import { SwatchbookIcon } from "iconkit/icons/SwatchbookIcon";
import { SwedishKronaSignIcon } from "iconkit/icons/SwedishKronaSignIcon";
import { SwiftIcon } from "iconkit/icons/SwiftIcon";
import { SwordIcon } from "iconkit/icons/SwordIcon";
import { SwordLaserAltIcon } from "iconkit/icons/SwordLaserAltIcon";
import { SwordLaserIcon } from "iconkit/icons/SwordLaserIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SwapArrowsIcon": SwapArrowsIcon,
  "SwapIcon": SwapIcon,
  "SwatchbookIcon": SwatchbookIcon,
  "SwedishKronaSignIcon": SwedishKronaSignIcon,
  "SwiftIcon": SwiftIcon,
  "SwordIcon": SwordIcon,
  "SwordLaserAltIcon": SwordLaserAltIcon,
  "SwordLaserIcon": SwordLaserIcon,
};
