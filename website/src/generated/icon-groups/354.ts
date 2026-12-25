import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PIcon } from "iconkit/icons/PIcon";
import { PadelBallIcon } from "iconkit/icons/PadelBallIcon";
import { PadelIcon } from "iconkit/icons/PadelIcon";
import { PadletIcon } from "iconkit/icons/PadletIcon";
import { Page4Icon } from "iconkit/icons/Page4Icon";
import { PageIcon } from "iconkit/icons/PageIcon";
import { PagelinesIcon } from "iconkit/icons/PagelinesIcon";
import { PagerIcon } from "iconkit/icons/PagerIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PIcon": PIcon,
  "PadelBallIcon": PadelBallIcon,
  "PadelIcon": PadelIcon,
  "PadletIcon": PadletIcon,
  "Page4Icon": Page4Icon,
  "PageIcon": PageIcon,
  "PagelinesIcon": PagelinesIcon,
  "PagerIcon": PagerIcon,
};
