import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CatIcon } from "iconkit/icons/CatIcon";
import { CatSpaceIcon } from "iconkit/icons/CatSpaceIcon";
import { CauldronIcon } from "iconkit/icons/CauldronIcon";
import { CcAmazonPayIcon } from "iconkit/icons/CcAmazonPayIcon";
import { CcAmexIcon } from "iconkit/icons/CcAmexIcon";
import { CcApplePayIcon } from "iconkit/icons/CcApplePayIcon";
import { CcDinersClubIcon } from "iconkit/icons/CcDinersClubIcon";
import { CcDiscoverIcon } from "iconkit/icons/CcDiscoverIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CatIcon": CatIcon,
  "CatSpaceIcon": CatSpaceIcon,
  "CauldronIcon": CauldronIcon,
  "CcAmazonPayIcon": CcAmazonPayIcon,
  "CcAmexIcon": CcAmexIcon,
  "CcApplePayIcon": CcApplePayIcon,
  "CcDinersClubIcon": CcDinersClubIcon,
  "CcDiscoverIcon": CcDiscoverIcon,
};
