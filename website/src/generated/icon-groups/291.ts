import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { InstagramSquareIcon } from "iconkit/icons/InstagramSquareIcon";
import { InstalodIcon } from "iconkit/icons/InstalodIcon";
import { IntegralIcon } from "iconkit/icons/IntegralIcon";
import { IntercomIcon } from "iconkit/icons/IntercomIcon";
import { InternetArchiveIcon } from "iconkit/icons/InternetArchiveIcon";
import { InternetExplorerIcon } from "iconkit/icons/InternetExplorerIcon";
import { InterrobangIcon } from "iconkit/icons/InterrobangIcon";
import { IntersectionIcon } from "iconkit/icons/IntersectionIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "InstagramSquareIcon": InstagramSquareIcon,
  "InstalodIcon": InstalodIcon,
  "IntegralIcon": IntegralIcon,
  "IntercomIcon": IntercomIcon,
  "InternetArchiveIcon": InternetArchiveIcon,
  "InternetExplorerIcon": InternetExplorerIcon,
  "InterrobangIcon": InterrobangIcon,
  "IntersectionIcon": IntersectionIcon,
};
