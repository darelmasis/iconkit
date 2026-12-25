import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SimCardIcon } from "iconkit/icons/SimCardIcon";
import { SimCardsIcon } from "iconkit/icons/SimCardsIcon";
import { SimplybuiltIcon } from "iconkit/icons/SimplybuiltIcon";
import { SingleQuoteLeftIcon } from "iconkit/icons/SingleQuoteLeftIcon";
import { SingleQuoteRightIcon } from "iconkit/icons/SingleQuoteRightIcon";
import { SinkIcon } from "iconkit/icons/SinkIcon";
import { SirenIcon } from "iconkit/icons/SirenIcon";
import { SirenOnIcon } from "iconkit/icons/SirenOnIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SimCardIcon": SimCardIcon,
  "SimCardsIcon": SimCardsIcon,
  "SimplybuiltIcon": SimplybuiltIcon,
  "SingleQuoteLeftIcon": SingleQuoteLeftIcon,
  "SingleQuoteRightIcon": SingleQuoteRightIcon,
  "SinkIcon": SinkIcon,
  "SirenIcon": SirenIcon,
  "SirenOnIcon": SirenOnIcon,
};
