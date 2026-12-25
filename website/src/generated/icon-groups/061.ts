import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BoothCurtainIcon } from "iconkit/icons/BoothCurtainIcon";
import { BootstrapIcon } from "iconkit/icons/BootstrapIcon";
import { BorderAllIcon } from "iconkit/icons/BorderAllIcon";
import { BorderBottomIcon } from "iconkit/icons/BorderBottomIcon";
import { BorderBottomRightIcon } from "iconkit/icons/BorderBottomRightIcon";
import { BorderCenterHIcon } from "iconkit/icons/BorderCenterHIcon";
import { BorderCenterVIcon } from "iconkit/icons/BorderCenterVIcon";
import { BorderInnerIcon } from "iconkit/icons/BorderInnerIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BoothCurtainIcon": BoothCurtainIcon,
  "BootstrapIcon": BootstrapIcon,
  "BorderAllIcon": BorderAllIcon,
  "BorderBottomIcon": BorderBottomIcon,
  "BorderBottomRightIcon": BorderBottomRightIcon,
  "BorderCenterHIcon": BorderCenterHIcon,
  "BorderCenterVIcon": BorderCenterVIcon,
  "BorderInnerIcon": BorderInnerIcon,
};
