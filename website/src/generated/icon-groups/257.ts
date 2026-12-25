import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HSquareIcon } from "iconkit/icons/HSquareIcon";
import { HackerNewsIcon } from "iconkit/icons/HackerNewsIcon";
import { HackerNewsSquareIcon } from "iconkit/icons/HackerNewsSquareIcon";
import { HackerrankIcon } from "iconkit/icons/HackerrankIcon";
import { HammerBrushIcon } from "iconkit/icons/HammerBrushIcon";
import { HammerCrashIcon } from "iconkit/icons/HammerCrashIcon";
import { HammerIcon } from "iconkit/icons/HammerIcon";
import { HammerWarIcon } from "iconkit/icons/HammerWarIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HSquareIcon": HSquareIcon,
  "HackerNewsIcon": HackerNewsIcon,
  "HackerNewsSquareIcon": HackerNewsSquareIcon,
  "HackerrankIcon": HackerrankIcon,
  "HammerBrushIcon": HammerBrushIcon,
  "HammerCrashIcon": HammerCrashIcon,
  "HammerIcon": HammerIcon,
  "HammerWarIcon": HammerWarIcon,
};
