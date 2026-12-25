import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { StackExchangeIcon } from "iconkit/icons/StackExchangeIcon";
import { StackOverflowIcon } from "iconkit/icons/StackOverflowIcon";
import { StackpathIcon } from "iconkit/icons/StackpathIcon";
import { StadiumIcon } from "iconkit/icons/StadiumIcon";
import { StaffIcon } from "iconkit/icons/StaffIcon";
import { StairCarIcon } from "iconkit/icons/StairCarIcon";
import { StairsIcon } from "iconkit/icons/StairsIcon";
import { StampIcon } from "iconkit/icons/StampIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "StackExchangeIcon": StackExchangeIcon,
  "StackOverflowIcon": StackOverflowIcon,
  "StackpathIcon": StackpathIcon,
  "StadiumIcon": StadiumIcon,
  "StaffIcon": StaffIcon,
  "StairCarIcon": StairCarIcon,
  "StairsIcon": StairsIcon,
  "StampIcon": StampIcon,
};
