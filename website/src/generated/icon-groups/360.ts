import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PeaceIcon } from "iconkit/icons/PeaceIcon";
import { PeachIcon } from "iconkit/icons/PeachIcon";
import { PeanutIcon } from "iconkit/icons/PeanutIcon";
import { PeanutsIcon } from "iconkit/icons/PeanutsIcon";
import { PeapodIcon } from "iconkit/icons/PeapodIcon";
import { PearIcon } from "iconkit/icons/PearIcon";
import { PedestalIcon } from "iconkit/icons/PedestalIcon";
import { PegasusIcon } from "iconkit/icons/PegasusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PeaceIcon": PeaceIcon,
  "PeachIcon": PeachIcon,
  "PeanutIcon": PeanutIcon,
  "PeanutsIcon": PeanutsIcon,
  "PeapodIcon": PeapodIcon,
  "PearIcon": PearIcon,
  "PedestalIcon": PedestalIcon,
  "PegasusIcon": PegasusIcon,
};
