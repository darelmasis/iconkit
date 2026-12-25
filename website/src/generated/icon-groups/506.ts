import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UltralyticsIcon } from "iconkit/icons/UltralyticsIcon";
import { UltralyticsYoloIcon } from "iconkit/icons/UltralyticsYoloIcon";
import { UmbracoIcon } from "iconkit/icons/UmbracoIcon";
import { UmbrellaAltIcon } from "iconkit/icons/UmbrellaAltIcon";
import { UmbrellaBeachIcon } from "iconkit/icons/UmbrellaBeachIcon";
import { UmbrellaIcon } from "iconkit/icons/UmbrellaIcon";
import { UnchartedIcon } from "iconkit/icons/UnchartedIcon";
import { UnderlineIcon } from "iconkit/icons/UnderlineIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UltralyticsIcon": UltralyticsIcon,
  "UltralyticsYoloIcon": UltralyticsYoloIcon,
  "UmbracoIcon": UmbracoIcon,
  "UmbrellaAltIcon": UmbrellaAltIcon,
  "UmbrellaBeachIcon": UmbrellaBeachIcon,
  "UmbrellaIcon": UmbrellaIcon,
  "UnchartedIcon": UnchartedIcon,
  "UnderlineIcon": UnderlineIcon,
};
