import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CrownIcon } from "iconkit/icons/CrownIcon";
import { CrutchIcon } from "iconkit/icons/CrutchIcon";
import { CrutchesIcon } from "iconkit/icons/CrutchesIcon";
import { CruzeiroSignIcon } from "iconkit/icons/CruzeiroSignIcon";
import { CrystalBallIcon } from "iconkit/icons/CrystalBallIcon";
import { Css3AltIcon } from "iconkit/icons/Css3AltIcon";
import { Css3Icon } from "iconkit/icons/Css3Icon";
import { CssIcon } from "iconkit/icons/CssIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CrownIcon": CrownIcon,
  "CrutchIcon": CrutchIcon,
  "CrutchesIcon": CrutchesIcon,
  "CruzeiroSignIcon": CruzeiroSignIcon,
  "CrystalBallIcon": CrystalBallIcon,
  "Css3AltIcon": Css3AltIcon,
  "Css3Icon": Css3Icon,
  "CssIcon": CssIcon,
};
