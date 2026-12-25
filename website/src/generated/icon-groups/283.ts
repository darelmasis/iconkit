import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HydraIcon } from "iconkit/icons/HydraIcon";
import { HyphenIcon } from "iconkit/icons/HyphenIcon";
import { ICursorIcon } from "iconkit/icons/ICursorIcon";
import { IIcon } from "iconkit/icons/IIcon";
import { IceCreamIcon } from "iconkit/icons/IceCreamIcon";
import { IceSkateIcon } from "iconkit/icons/IceSkateIcon";
import { IciclesIcon } from "iconkit/icons/IciclesIcon";
import { Icon00Icon } from "iconkit/icons/Icon00Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HydraIcon": HydraIcon,
  "HyphenIcon": HyphenIcon,
  "ICursorIcon": ICursorIcon,
  "IIcon": IIcon,
  "IceCreamIcon": IceCreamIcon,
  "IceSkateIcon": IceSkateIcon,
  "IciclesIcon": IciclesIcon,
  "Icon00Icon": Icon00Icon,
};
