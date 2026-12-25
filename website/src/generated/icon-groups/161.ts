import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CreativeCommonsShareIcon } from "iconkit/icons/CreativeCommonsShareIcon";
import { CreativeCommonsZeroIcon } from "iconkit/icons/CreativeCommonsZeroIcon";
import { CreditCardBlankIcon } from "iconkit/icons/CreditCardBlankIcon";
import { CreditCardFrontIcon } from "iconkit/icons/CreditCardFrontIcon";
import { CreditCardIcon } from "iconkit/icons/CreditCardIcon";
import { CreemeeIcon } from "iconkit/icons/CreemeeIcon";
import { CricketBatIcon } from "iconkit/icons/CricketBatIcon";
import { CricketIcon } from "iconkit/icons/CricketIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CreativeCommonsShareIcon": CreativeCommonsShareIcon,
  "CreativeCommonsZeroIcon": CreativeCommonsZeroIcon,
  "CreditCardBlankIcon": CreditCardBlankIcon,
  "CreditCardFrontIcon": CreditCardFrontIcon,
  "CreditCardIcon": CreditCardIcon,
  "CreemeeIcon": CreemeeIcon,
  "CricketBatIcon": CricketBatIcon,
  "CricketIcon": CricketIcon,
};
