import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HospitalsIcon } from "iconkit/icons/HospitalsIcon";
import { HotTubIcon } from "iconkit/icons/HotTubIcon";
import { HotdogIcon } from "iconkit/icons/HotdogIcon";
import { HotelIcon } from "iconkit/icons/HotelIcon";
import { HotjarIcon } from "iconkit/icons/HotjarIcon";
import { Hourglass1Icon } from "iconkit/icons/Hourglass1Icon";
import { Hourglass2Icon } from "iconkit/icons/Hourglass2Icon";
import { Hourglass3Icon } from "iconkit/icons/Hourglass3Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HospitalsIcon": HospitalsIcon,
  "HotTubIcon": HotTubIcon,
  "HotdogIcon": HotdogIcon,
  "HotelIcon": HotelIcon,
  "HotjarIcon": HotjarIcon,
  "Hourglass1Icon": Hourglass1Icon,
  "Hourglass2Icon": Hourglass2Icon,
  "Hourglass3Icon": Hourglass3Icon,
};
