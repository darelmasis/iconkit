import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SidebarIcon } from "iconkit/icons/SidebarIcon";
import { SigmaIcon } from "iconkit/icons/SigmaIcon";
import { SignIcon } from "iconkit/icons/SignIcon";
import { SignPostIcon } from "iconkit/icons/SignPostIcon";
import { SignPostsIcon } from "iconkit/icons/SignPostsIcon";
import { SignPostsWrenchIcon } from "iconkit/icons/SignPostsWrenchIcon";
import { Signal1Icon } from "iconkit/icons/Signal1Icon";
import { Signal2Icon } from "iconkit/icons/Signal2Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SidebarIcon": SidebarIcon,
  "SigmaIcon": SigmaIcon,
  "SignIcon": SignIcon,
  "SignPostIcon": SignPostIcon,
  "SignPostsIcon": SignPostsIcon,
  "SignPostsWrenchIcon": SignPostsWrenchIcon,
  "Signal1Icon": Signal1Icon,
  "Signal2Icon": Signal2Icon,
};
