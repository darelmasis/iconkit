import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { StaplerIcon } from "iconkit/icons/StaplerIcon";
import { StarAndCrescentIcon } from "iconkit/icons/StarAndCrescentIcon";
import { StarChristmasIcon } from "iconkit/icons/StarChristmasIcon";
import { StarExclamationIcon } from "iconkit/icons/StarExclamationIcon";
import { StarHalfAltIcon } from "iconkit/icons/StarHalfAltIcon";
import { StarHalfIcon } from "iconkit/icons/StarHalfIcon";
import { StarIcon } from "iconkit/icons/StarIcon";
import { StarOfDavidIcon } from "iconkit/icons/StarOfDavidIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "StaplerIcon": StaplerIcon,
  "StarAndCrescentIcon": StarAndCrescentIcon,
  "StarChristmasIcon": StarChristmasIcon,
  "StarExclamationIcon": StarExclamationIcon,
  "StarHalfAltIcon": StarHalfAltIcon,
  "StarHalfIcon": StarHalfIcon,
  "StarIcon": StarIcon,
  "StarOfDavidIcon": StarOfDavidIcon,
};
