import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CaravanAltIcon } from "iconkit/icons/CaravanAltIcon";
import { CaravanIcon } from "iconkit/icons/CaravanIcon";
import { CardClubIcon } from "iconkit/icons/CardClubIcon";
import { CardDiamondIcon } from "iconkit/icons/CardDiamondIcon";
import { CardHeartIcon } from "iconkit/icons/CardHeartIcon";
import { CardSpadeIcon } from "iconkit/icons/CardSpadeIcon";
import { CardsBlankIcon } from "iconkit/icons/CardsBlankIcon";
import { CardsIcon } from "iconkit/icons/CardsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CaravanAltIcon": CaravanAltIcon,
  "CaravanIcon": CaravanIcon,
  "CardClubIcon": CardClubIcon,
  "CardDiamondIcon": CardDiamondIcon,
  "CardHeartIcon": CardHeartIcon,
  "CardSpadeIcon": CardSpadeIcon,
  "CardsBlankIcon": CardsBlankIcon,
  "CardsIcon": CardsIcon,
};
