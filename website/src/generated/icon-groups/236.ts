import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FortIcon } from "iconkit/icons/FortIcon";
import { ForumbeeIcon } from "iconkit/icons/ForumbeeIcon";
import { ForwardIcon } from "iconkit/icons/ForwardIcon";
import { ForwardStepIcon } from "iconkit/icons/ForwardStepIcon";
import { FoursquareIcon } from "iconkit/icons/FoursquareIcon";
import { FragileIcon } from "iconkit/icons/FragileIcon";
import { FrameIcon } from "iconkit/icons/FrameIcon";
import { FrancSignIcon } from "iconkit/icons/FrancSignIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FortIcon": FortIcon,
  "ForumbeeIcon": ForumbeeIcon,
  "ForwardIcon": ForwardIcon,
  "ForwardStepIcon": ForwardStepIcon,
  "FoursquareIcon": FoursquareIcon,
  "FragileIcon": FragileIcon,
  "FrameIcon": FrameIcon,
  "FrancSignIcon": FrancSignIcon,
};
