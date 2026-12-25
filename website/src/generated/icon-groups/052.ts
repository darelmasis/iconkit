import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BiohazardIcon } from "iconkit/icons/BiohazardIcon";
import { BirdIcon } from "iconkit/icons/BirdIcon";
import { BirthdayCakeIcon } from "iconkit/icons/BirthdayCakeIcon";
import { BitbucketIcon } from "iconkit/icons/BitbucketIcon";
import { BitcoinIcon } from "iconkit/icons/BitcoinIcon";
import { BitcoinSignIcon } from "iconkit/icons/BitcoinSignIcon";
import { BityIcon } from "iconkit/icons/BityIcon";
import { BlackTieIcon } from "iconkit/icons/BlackTieIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BiohazardIcon": BiohazardIcon,
  "BirdIcon": BirdIcon,
  "BirthdayCakeIcon": BirthdayCakeIcon,
  "BitbucketIcon": BitbucketIcon,
  "BitcoinIcon": BitcoinIcon,
  "BitcoinSignIcon": BitcoinSignIcon,
  "BityIcon": BityIcon,
  "BlackTieIcon": BlackTieIcon,
};
