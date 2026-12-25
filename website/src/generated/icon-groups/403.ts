import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RetweetIcon } from "iconkit/icons/RetweetIcon";
import { RevIcon } from "iconkit/icons/RevIcon";
import { RhombusIcon } from "iconkit/icons/RhombusIcon";
import { RibbonIcon } from "iconkit/icons/RibbonIcon";
import { RightFromBracketIcon } from "iconkit/icons/RightFromBracketIcon";
import { RightFromDottedLineIcon } from "iconkit/icons/RightFromDottedLineIcon";
import { RightLeftLargeIcon } from "iconkit/icons/RightLeftLargeIcon";
import { RightLongToLineIcon } from "iconkit/icons/RightLongToLineIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RetweetIcon": RetweetIcon,
  "RevIcon": RevIcon,
  "RhombusIcon": RhombusIcon,
  "RibbonIcon": RibbonIcon,
  "RightFromBracketIcon": RightFromBracketIcon,
  "RightFromDottedLineIcon": RightFromDottedLineIcon,
  "RightLeftLargeIcon": RightLeftLargeIcon,
  "RightLongToLineIcon": RightLongToLineIcon,
};
