import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareUpLeftIcon } from "iconkit/icons/SquareUpLeftIcon";
import { SquareUpworkIcon } from "iconkit/icons/SquareUpworkIcon";
import { SquareUserIcon } from "iconkit/icons/SquareUserIcon";
import { SquareVIcon } from "iconkit/icons/SquareVIcon";
import { SquareViadeoIcon } from "iconkit/icons/SquareViadeoIcon";
import { SquareVimeoIcon } from "iconkit/icons/SquareVimeoIcon";
import { SquareVirusIcon } from "iconkit/icons/SquareVirusIcon";
import { SquareWIcon } from "iconkit/icons/SquareWIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareUpLeftIcon": SquareUpLeftIcon,
  "SquareUpworkIcon": SquareUpworkIcon,
  "SquareUserIcon": SquareUserIcon,
  "SquareVIcon": SquareVIcon,
  "SquareViadeoIcon": SquareViadeoIcon,
  "SquareVimeoIcon": SquareVimeoIcon,
  "SquareVirusIcon": SquareVirusIcon,
  "SquareWIcon": SquareWIcon,
};
