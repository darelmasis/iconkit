import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MaleIcon } from "iconkit/icons/MaleIcon";
import { ManatSignIcon } from "iconkit/icons/ManatSignIcon";
import { MandalorianIcon } from "iconkit/icons/MandalorianIcon";
import { MandolinIcon } from "iconkit/icons/MandolinIcon";
import { MangoIcon } from "iconkit/icons/MangoIcon";
import { ManholeIcon } from "iconkit/icons/ManholeIcon";
import { MapIcon } from "iconkit/icons/MapIcon";
import { MapLocationDotIcon } from "iconkit/icons/MapLocationDotIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MaleIcon": MaleIcon,
  "ManatSignIcon": ManatSignIcon,
  "MandalorianIcon": MandalorianIcon,
  "MandolinIcon": MandolinIcon,
  "MangoIcon": MangoIcon,
  "ManholeIcon": ManholeIcon,
  "MapIcon": MapIcon,
  "MapLocationDotIcon": MapLocationDotIcon,
};
