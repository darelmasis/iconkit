import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DeafIcon } from "iconkit/icons/DeafIcon";
import { DebianIcon } from "iconkit/icons/DebianIcon";
import { DedentIcon } from "iconkit/icons/DedentIcon";
import { DeerIcon } from "iconkit/icons/DeerIcon";
import { DeerRudolphIcon } from "iconkit/icons/DeerRudolphIcon";
import { DeezerIcon } from "iconkit/icons/DeezerIcon";
import { DeleteRightIcon } from "iconkit/icons/DeleteRightIcon";
import { DeliciousIcon } from "iconkit/icons/DeliciousIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DeafIcon": DeafIcon,
  "DebianIcon": DebianIcon,
  "DedentIcon": DedentIcon,
  "DeerIcon": DeerIcon,
  "DeerRudolphIcon": DeerRudolphIcon,
  "DeezerIcon": DeezerIcon,
  "DeleteRightIcon": DeleteRightIcon,
  "DeliciousIcon": DeliciousIcon,
};
