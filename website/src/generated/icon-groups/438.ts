import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SpellCheckIcon } from "iconkit/icons/SpellCheckIcon";
import { SpiderBlackWidowIcon } from "iconkit/icons/SpiderBlackWidowIcon";
import { SpiderIcon } from "iconkit/icons/SpiderIcon";
import { SpiderWebIcon } from "iconkit/icons/SpiderWebIcon";
import { SpineIcon } from "iconkit/icons/SpineIcon";
import { SpinnerIcon } from "iconkit/icons/SpinnerIcon";
import { SpinnerScaleIcon } from "iconkit/icons/SpinnerScaleIcon";
import { SpinnerThirdIcon } from "iconkit/icons/SpinnerThirdIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SpellCheckIcon": SpellCheckIcon,
  "SpiderBlackWidowIcon": SpiderBlackWidowIcon,
  "SpiderIcon": SpiderIcon,
  "SpiderWebIcon": SpiderWebIcon,
  "SpineIcon": SpineIcon,
  "SpinnerIcon": SpinnerIcon,
  "SpinnerScaleIcon": SpinnerScaleIcon,
  "SpinnerThirdIcon": SpinnerThirdIcon,
};
