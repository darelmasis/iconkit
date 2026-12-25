import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { EarlybirdsIcon } from "iconkit/icons/EarlybirdsIcon";
import { EarthAfricaIcon } from "iconkit/icons/EarthAfricaIcon";
import { EarthAsiaIcon } from "iconkit/icons/EarthAsiaIcon";
import { EarthEuropeIcon } from "iconkit/icons/EarthEuropeIcon";
import { EarthIcon } from "iconkit/icons/EarthIcon";
import { EarthOceaniaIcon } from "iconkit/icons/EarthOceaniaIcon";
import { EbayIcon } from "iconkit/icons/EbayIcon";
import { EclipseAltIcon } from "iconkit/icons/EclipseAltIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "EarlybirdsIcon": EarlybirdsIcon,
  "EarthAfricaIcon": EarthAfricaIcon,
  "EarthAsiaIcon": EarthAsiaIcon,
  "EarthEuropeIcon": EarthEuropeIcon,
  "EarthIcon": EarthIcon,
  "EarthOceaniaIcon": EarthOceaniaIcon,
  "EbayIcon": EbayIcon,
  "EclipseAltIcon": EclipseAltIcon,
};
