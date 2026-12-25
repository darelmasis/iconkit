import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { OrcidIcon } from "iconkit/icons/OrcidIcon";
import { OrnamentIcon } from "iconkit/icons/OrnamentIcon";
import { OsiIcon } from "iconkit/icons/OsiIcon";
import { OtterIcon } from "iconkit/icons/OtterIcon";
import { OutletIcon } from "iconkit/icons/OutletIcon";
import { OvenIcon } from "iconkit/icons/OvenIcon";
import { OverlineIcon } from "iconkit/icons/OverlineIcon";
import { OwlIcon } from "iconkit/icons/OwlIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "OrcidIcon": OrcidIcon,
  "OrnamentIcon": OrnamentIcon,
  "OsiIcon": OsiIcon,
  "OtterIcon": OtterIcon,
  "OutletIcon": OutletIcon,
  "OvenIcon": OvenIcon,
  "OverlineIcon": OverlineIcon,
  "OwlIcon": OwlIcon,
};
