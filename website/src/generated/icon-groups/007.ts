import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AnchorIcon } from "iconkit/icons/AnchorIcon";
import { AnchorLockIcon } from "iconkit/icons/AnchorLockIcon";
import { AndroidIcon } from "iconkit/icons/AndroidIcon";
import { AngelIcon } from "iconkit/icons/AngelIcon";
import { AngellistIcon } from "iconkit/icons/AngellistIcon";
import { Angle90Icon } from "iconkit/icons/Angle90Icon";
import { AngleDoubleDownIcon } from "iconkit/icons/AngleDoubleDownIcon";
import { AngleDoubleLeftIcon } from "iconkit/icons/AngleDoubleLeftIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AnchorIcon": AnchorIcon,
  "AnchorLockIcon": AnchorLockIcon,
  "AndroidIcon": AndroidIcon,
  "AngelIcon": AngelIcon,
  "AngellistIcon": AngellistIcon,
  "Angle90Icon": Angle90Icon,
  "AngleDoubleDownIcon": AngleDoubleDownIcon,
  "AngleDoubleLeftIcon": AngleDoubleLeftIcon,
};
