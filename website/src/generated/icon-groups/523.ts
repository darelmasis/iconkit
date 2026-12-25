import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { VenusMarsIcon } from "iconkit/icons/VenusMarsIcon";
import { VestIcon } from "iconkit/icons/VestIcon";
import { VestPatchesIcon } from "iconkit/icons/VestPatchesIcon";
import { ViacoinIcon } from "iconkit/icons/ViacoinIcon";
import { ViadeoIcon } from "iconkit/icons/ViadeoIcon";
import { VialCircleCheckIcon } from "iconkit/icons/VialCircleCheckIcon";
import { VialIcon } from "iconkit/icons/VialIcon";
import { VialVerticalIcon } from "iconkit/icons/VialVerticalIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "VenusMarsIcon": VenusMarsIcon,
  "VestIcon": VestIcon,
  "VestPatchesIcon": VestPatchesIcon,
  "ViacoinIcon": ViacoinIcon,
  "ViadeoIcon": ViadeoIcon,
  "VialCircleCheckIcon": VialCircleCheckIcon,
  "VialIcon": VialIcon,
  "VialVerticalIcon": VialVerticalIcon,
};
