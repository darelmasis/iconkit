import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AppStoreIcon } from "iconkit/icons/AppStoreIcon";
import { AppStoreIosIcon } from "iconkit/icons/AppStoreIosIcon";
import { ApperIcon } from "iconkit/icons/ApperIcon";
import { AppleAltIcon } from "iconkit/icons/AppleAltIcon";
import { AppleCoreIcon } from "iconkit/icons/AppleCoreIcon";
import { AppleIcon } from "iconkit/icons/AppleIcon";
import { ApplePayIcon } from "iconkit/icons/ApplePayIcon";
import { AquariusIcon } from "iconkit/icons/AquariusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AppStoreIcon": AppStoreIcon,
  "AppStoreIosIcon": AppStoreIosIcon,
  "ApperIcon": ApperIcon,
  "AppleAltIcon": AppleAltIcon,
  "AppleCoreIcon": AppleCoreIcon,
  "AppleIcon": AppleIcon,
  "ApplePayIcon": ApplePayIcon,
  "AquariusIcon": AquariusIcon,
};
