import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CpanelIcon } from "iconkit/icons/CpanelIcon";
import { CrabIcon } from "iconkit/icons/CrabIcon";
import { CrateAppleIcon } from "iconkit/icons/CrateAppleIcon";
import { CrateEmptyIcon } from "iconkit/icons/CrateEmptyIcon";
import { CreativeCommonsByIcon } from "iconkit/icons/CreativeCommonsByIcon";
import { CreativeCommonsIcon } from "iconkit/icons/CreativeCommonsIcon";
import { CreativeCommonsNcEuIcon } from "iconkit/icons/CreativeCommonsNcEuIcon";
import { CreativeCommonsNcIcon } from "iconkit/icons/CreativeCommonsNcIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CpanelIcon": CpanelIcon,
  "CrabIcon": CrabIcon,
  "CrateAppleIcon": CrateAppleIcon,
  "CrateEmptyIcon": CrateEmptyIcon,
  "CreativeCommonsByIcon": CreativeCommonsByIcon,
  "CreativeCommonsIcon": CreativeCommonsIcon,
  "CreativeCommonsNcEuIcon": CreativeCommonsNcEuIcon,
  "CreativeCommonsNcIcon": CreativeCommonsNcIcon,
};
