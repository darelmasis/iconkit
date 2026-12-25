import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PiedPiperAltIcon } from "iconkit/icons/PiedPiperAltIcon";
import { PiedPiperHatIcon } from "iconkit/icons/PiedPiperHatIcon";
import { PiedPiperIcon } from "iconkit/icons/PiedPiperIcon";
import { PiedPiperPpIcon } from "iconkit/icons/PiedPiperPpIcon";
import { PiedPiperSquareIcon } from "iconkit/icons/PiedPiperSquareIcon";
import { PigIcon } from "iconkit/icons/PigIcon";
import { PiggyBankIcon } from "iconkit/icons/PiggyBankIcon";
import { PillsIcon } from "iconkit/icons/PillsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PiedPiperAltIcon": PiedPiperAltIcon,
  "PiedPiperHatIcon": PiedPiperHatIcon,
  "PiedPiperIcon": PiedPiperIcon,
  "PiedPiperPpIcon": PiedPiperPpIcon,
  "PiedPiperSquareIcon": PiedPiperSquareIcon,
  "PigIcon": PigIcon,
  "PiggyBankIcon": PiggyBankIcon,
  "PillsIcon": PillsIcon,
};
