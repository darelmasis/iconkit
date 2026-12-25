import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PersonDollyEmptyIcon } from "iconkit/icons/PersonDollyEmptyIcon";
import { PersonDollyIcon } from "iconkit/icons/PersonDollyIcon";
import { PersonDressBurstIcon } from "iconkit/icons/PersonDressBurstIcon";
import { PersonDressFairyIcon } from "iconkit/icons/PersonDressFairyIcon";
import { PersonDressSimpleIcon } from "iconkit/icons/PersonDressSimpleIcon";
import { PersonDrowningIcon } from "iconkit/icons/PersonDrowningIcon";
import { PersonFairyIcon } from "iconkit/icons/PersonFairyIcon";
import { PersonFallingBurstIcon } from "iconkit/icons/PersonFallingBurstIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PersonDollyEmptyIcon": PersonDollyEmptyIcon,
  "PersonDollyIcon": PersonDollyIcon,
  "PersonDressBurstIcon": PersonDressBurstIcon,
  "PersonDressFairyIcon": PersonDressFairyIcon,
  "PersonDressSimpleIcon": PersonDressSimpleIcon,
  "PersonDrowningIcon": PersonDrowningIcon,
  "PersonFairyIcon": PersonFairyIcon,
  "PersonFallingBurstIcon": PersonFallingBurstIcon,
};
