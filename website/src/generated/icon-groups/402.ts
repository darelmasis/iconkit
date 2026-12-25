import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RepeatIcon } from "iconkit/icons/RepeatIcon";
import { ReplyClockIcon } from "iconkit/icons/ReplyClockIcon";
import { ReplydIcon } from "iconkit/icons/ReplydIcon";
import { RepublicanIcon } from "iconkit/icons/RepublicanIcon";
import { ResearchgateIcon } from "iconkit/icons/ResearchgateIcon";
import { ResolvingIcon } from "iconkit/icons/ResolvingIcon";
import { RestroomIcon } from "iconkit/icons/RestroomIcon";
import { RestroomSimpleIcon } from "iconkit/icons/RestroomSimpleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RepeatIcon": RepeatIcon,
  "ReplyClockIcon": ReplyClockIcon,
  "ReplydIcon": ReplydIcon,
  "RepublicanIcon": RepublicanIcon,
  "ResearchgateIcon": ResearchgateIcon,
  "ResolvingIcon": ResolvingIcon,
  "RestroomIcon": RestroomIcon,
  "RestroomSimpleIcon": RestroomSimpleIcon,
};
