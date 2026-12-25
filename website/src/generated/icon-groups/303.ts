import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LaptopMobileIcon } from "iconkit/icons/LaptopMobileIcon";
import { LaptopSlashIcon } from "iconkit/icons/LaptopSlashIcon";
import { LaravelIcon } from "iconkit/icons/LaravelIcon";
import { LariSignIcon } from "iconkit/icons/LariSignIcon";
import { LassoIcon } from "iconkit/icons/LassoIcon";
import { LassoSparklesIcon } from "iconkit/icons/LassoSparklesIcon";
import { LastfmIcon } from "iconkit/icons/LastfmIcon";
import { LastfmSquareIcon } from "iconkit/icons/LastfmSquareIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LaptopMobileIcon": LaptopMobileIcon,
  "LaptopSlashIcon": LaptopSlashIcon,
  "LaravelIcon": LaravelIcon,
  "LariSignIcon": LariSignIcon,
  "LassoIcon": LassoIcon,
  "LassoSparklesIcon": LassoSparklesIcon,
  "LastfmIcon": LastfmIcon,
  "LastfmSquareIcon": LastfmSquareIcon,
};
