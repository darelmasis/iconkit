import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TentArrowsDownIcon } from "iconkit/icons/TentArrowsDownIcon";
import { TentCircusIcon } from "iconkit/icons/TentCircusIcon";
import { TentDoublePeakIcon } from "iconkit/icons/TentDoublePeakIcon";
import { TentIcon } from "iconkit/icons/TentIcon";
import { TentsIcon } from "iconkit/icons/TentsIcon";
import { TerminalIcon } from "iconkit/icons/TerminalIcon";
import { TeslaIcon } from "iconkit/icons/TeslaIcon";
import { TexIcon } from "iconkit/icons/TexIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TentArrowsDownIcon": TentArrowsDownIcon,
  "TentCircusIcon": TentCircusIcon,
  "TentDoublePeakIcon": TentDoublePeakIcon,
  "TentIcon": TentIcon,
  "TentsIcon": TentsIcon,
  "TerminalIcon": TerminalIcon,
  "TeslaIcon": TeslaIcon,
  "TexIcon": TexIcon,
};
