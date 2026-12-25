import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AlignSlashIcon } from "iconkit/icons/AlignSlashIcon";
import { AlipayIcon } from "iconkit/icons/AlipayIcon";
import { AllergiesIcon } from "iconkit/icons/AllergiesIcon";
import { AlmostEqualToIcon } from "iconkit/icons/AlmostEqualToIcon";
import { AltIcon } from "iconkit/icons/AltIcon";
import { AmazonIcon } from "iconkit/icons/AmazonIcon";
import { AmazonPayIcon } from "iconkit/icons/AmazonPayIcon";
import { AmbulanceIcon } from "iconkit/icons/AmbulanceIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AlignSlashIcon": AlignSlashIcon,
  "AlipayIcon": AlipayIcon,
  "AllergiesIcon": AllergiesIcon,
  "AlmostEqualToIcon": AlmostEqualToIcon,
  "AltIcon": AltIcon,
  "AmazonIcon": AmazonIcon,
  "AmazonPayIcon": AmazonPayIcon,
  "AmbulanceIcon": AmbulanceIcon,
};
