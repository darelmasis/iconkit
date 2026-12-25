import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { WizardsOfTheCoastIcon } from "iconkit/icons/WizardsOfTheCoastIcon";
import { WoduIcon } from "iconkit/icons/WoduIcon";
import { WolfPackBattalionIcon } from "iconkit/icons/WolfPackBattalionIcon";
import { WordpressIcon } from "iconkit/icons/WordpressIcon";
import { WordpressSimpleIcon } from "iconkit/icons/WordpressSimpleIcon";
import { WormIcon } from "iconkit/icons/WormIcon";
import { WpbeginnerIcon } from "iconkit/icons/WpbeginnerIcon";
import { WpexplorerIcon } from "iconkit/icons/WpexplorerIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "WizardsOfTheCoastIcon": WizardsOfTheCoastIcon,
  "WoduIcon": WoduIcon,
  "WolfPackBattalionIcon": WolfPackBattalionIcon,
  "WordpressIcon": WordpressIcon,
  "WordpressSimpleIcon": WordpressSimpleIcon,
  "WormIcon": WormIcon,
  "WpbeginnerIcon": WpbeginnerIcon,
  "WpexplorerIcon": WpexplorerIcon,
};
