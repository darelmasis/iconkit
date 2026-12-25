import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LumonIcon } from "iconkit/icons/LumonIcon";
import { LungsIcon } from "iconkit/icons/LungsIcon";
import { LungsVirusIcon } from "iconkit/icons/LungsVirusIcon";
import { LycheeIcon } from "iconkit/icons/LycheeIcon";
import { LyftIcon } from "iconkit/icons/LyftIcon";
import { MIcon } from "iconkit/icons/MIcon";
import { MaceIcon } from "iconkit/icons/MaceIcon";
import { MagentoIcon } from "iconkit/icons/MagentoIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LumonIcon": LumonIcon,
  "LungsIcon": LungsIcon,
  "LungsVirusIcon": LungsVirusIcon,
  "LycheeIcon": LycheeIcon,
  "LyftIcon": LyftIcon,
  "MIcon": MIcon,
  "MaceIcon": MaceIcon,
  "MagentoIcon": MagentoIcon,
};
