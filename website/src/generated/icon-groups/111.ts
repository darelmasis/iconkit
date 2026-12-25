import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Circle1Icon } from "iconkit/icons/Circle1Icon";
import { Circle2Icon } from "iconkit/icons/Circle2Icon";
import { Circle3Icon } from "iconkit/icons/Circle3Icon";
import { Circle4Icon } from "iconkit/icons/Circle4Icon";
import { Circle5Icon } from "iconkit/icons/Circle5Icon";
import { Circle6Icon } from "iconkit/icons/Circle6Icon";
import { Circle7Icon } from "iconkit/icons/Circle7Icon";
import { Circle8Icon } from "iconkit/icons/Circle8Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Circle1Icon": Circle1Icon,
  "Circle2Icon": Circle2Icon,
  "Circle3Icon": Circle3Icon,
  "Circle4Icon": Circle4Icon,
  "Circle5Icon": Circle5Icon,
  "Circle6Icon": Circle6Icon,
  "Circle7Icon": Circle7Icon,
  "Circle8Icon": Circle8Icon,
};
