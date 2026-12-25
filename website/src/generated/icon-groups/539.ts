import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { WpformsIcon } from "iconkit/icons/WpformsIcon";
import { WreathIcon } from "iconkit/icons/WreathIcon";
import { WreathLaurelIcon } from "iconkit/icons/WreathLaurelIcon";
import { WrenchIcon } from "iconkit/icons/WrenchIcon";
import { WrenchSimpleIcon } from "iconkit/icons/WrenchSimpleIcon";
import { XIcon } from "iconkit/icons/XIcon";
import { XRayIcon } from "iconkit/icons/XRayIcon";
import { XTwitterIcon } from "iconkit/icons/XTwitterIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "WpformsIcon": WpformsIcon,
  "WreathIcon": WreathIcon,
  "WreathLaurelIcon": WreathLaurelIcon,
  "WrenchIcon": WrenchIcon,
  "WrenchSimpleIcon": WrenchSimpleIcon,
  "XIcon": XIcon,
  "XRayIcon": XRayIcon,
  "XTwitterIcon": XTwitterIcon,
};
