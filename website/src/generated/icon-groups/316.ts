import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LockOpenIcon } from "iconkit/icons/LockOpenIcon";
import { LocustIcon } from "iconkit/icons/LocustIcon";
import { LollipopIcon } from "iconkit/icons/LollipopIcon";
import { LongArrowAltRightIcon } from "iconkit/icons/LongArrowAltRightIcon";
import { LongArrowAltUpIcon } from "iconkit/icons/LongArrowAltUpIcon";
import { LotusIcon } from "iconkit/icons/LotusIcon";
import { LuchadorIcon } from "iconkit/icons/LuchadorIcon";
import { LumonDropIcon } from "iconkit/icons/LumonDropIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LockOpenIcon": LockOpenIcon,
  "LocustIcon": LocustIcon,
  "LollipopIcon": LollipopIcon,
  "LongArrowAltRightIcon": LongArrowAltRightIcon,
  "LongArrowAltUpIcon": LongArrowAltUpIcon,
  "LotusIcon": LotusIcon,
  "LuchadorIcon": LuchadorIcon,
  "LumonDropIcon": LumonDropIcon,
};
