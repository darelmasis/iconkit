import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { StarOfLifeIcon } from "iconkit/icons/StarOfLifeIcon";
import { StarSharpHalfAltIcon } from "iconkit/icons/StarSharpHalfAltIcon";
import { StarSharpHalfIcon } from "iconkit/icons/StarSharpHalfIcon";
import { StarSharpIcon } from "iconkit/icons/StarSharpIcon";
import { StarShootingIcon } from "iconkit/icons/StarShootingIcon";
import { StarfighterAltAdvancedIcon } from "iconkit/icons/StarfighterAltAdvancedIcon";
import { StarfighterAltIcon } from "iconkit/icons/StarfighterAltIcon";
import { StarfighterIcon } from "iconkit/icons/StarfighterIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "StarOfLifeIcon": StarOfLifeIcon,
  "StarSharpHalfAltIcon": StarSharpHalfAltIcon,
  "StarSharpHalfIcon": StarSharpHalfIcon,
  "StarSharpIcon": StarSharpIcon,
  "StarShootingIcon": StarShootingIcon,
  "StarfighterAltAdvancedIcon": StarfighterAltAdvancedIcon,
  "StarfighterAltIcon": StarfighterAltIcon,
  "StarfighterIcon": StarfighterIcon,
};
