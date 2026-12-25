import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowsMinimizeIcon } from "iconkit/icons/ArrowsMinimizeIcon";
import { ArrowsRepeat1Icon } from "iconkit/icons/ArrowsRepeat1Icon";
import { ArrowsRepeatIcon } from "iconkit/icons/ArrowsRepeatIcon";
import { ArrowsRetweetIcon } from "iconkit/icons/ArrowsRetweetIcon";
import { ArrowsRotateIcon } from "iconkit/icons/ArrowsRotateIcon";
import { ArrowsRotateReverseIcon } from "iconkit/icons/ArrowsRotateReverseIcon";
import { ArrowsSpinIcon } from "iconkit/icons/ArrowsSpinIcon";
import { ArrowsSplitUpAndLeftIcon } from "iconkit/icons/ArrowsSplitUpAndLeftIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowsMinimizeIcon": ArrowsMinimizeIcon,
  "ArrowsRepeat1Icon": ArrowsRepeat1Icon,
  "ArrowsRepeatIcon": ArrowsRepeatIcon,
  "ArrowsRetweetIcon": ArrowsRetweetIcon,
  "ArrowsRotateIcon": ArrowsRotateIcon,
  "ArrowsRotateReverseIcon": ArrowsRotateReverseIcon,
  "ArrowsSpinIcon": ArrowsSpinIcon,
  "ArrowsSplitUpAndLeftIcon": ArrowsSplitUpAndLeftIcon,
};
