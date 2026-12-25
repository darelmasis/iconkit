import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { A11yProjectIcon } from "iconkit/icons/A11yProjectIcon";
import { AIcon } from "iconkit/icons/AIcon";
import { AbacusIcon } from "iconkit/icons/AbacusIcon";
import { AccentGraveIcon } from "iconkit/icons/AccentGraveIcon";
import { AccessibleIconIcon } from "iconkit/icons/AccessibleIconIcon";
import { AccusoftIcon } from "iconkit/icons/AccusoftIcon";
import { AcornIcon } from "iconkit/icons/AcornIcon";
import { AdIcon } from "iconkit/icons/AdIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "A11yProjectIcon": A11yProjectIcon,
  "AIcon": AIcon,
  "AbacusIcon": AbacusIcon,
  "AccentGraveIcon": AccentGraveIcon,
  "AccessibleIconIcon": AccessibleIconIcon,
  "AccusoftIcon": AccusoftIcon,
  "AcornIcon": AcornIcon,
  "AdIcon": AdIcon,
};
