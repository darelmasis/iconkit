import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Typo3Icon } from "iconkit/icons/Typo3Icon";
import { UIcon } from "iconkit/icons/UIcon";
import { UTurnDownLeftIcon } from "iconkit/icons/UTurnDownLeftIcon";
import { UTurnDownRightIcon } from "iconkit/icons/UTurnDownRightIcon";
import { UTurnIcon } from "iconkit/icons/UTurnIcon";
import { UTurnLeftUpIcon } from "iconkit/icons/UTurnLeftUpIcon";
import { UTurnRightDownIcon } from "iconkit/icons/UTurnRightDownIcon";
import { UTurnRightUpIcon } from "iconkit/icons/UTurnRightUpIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Typo3Icon": Typo3Icon,
  "UIcon": UIcon,
  "UTurnDownLeftIcon": UTurnDownLeftIcon,
  "UTurnDownRightIcon": UTurnDownRightIcon,
  "UTurnIcon": UTurnIcon,
  "UTurnLeftUpIcon": UTurnLeftUpIcon,
  "UTurnRightDownIcon": UTurnRightDownIcon,
  "UTurnRightUpIcon": UTurnRightUpIcon,
};
