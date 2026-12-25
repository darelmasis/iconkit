import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ClothesHangerIcon } from "iconkit/icons/ClothesHangerIcon";
import { CloudArrowDownIcon } from "iconkit/icons/CloudArrowDownIcon";
import { CloudArrowUpIcon } from "iconkit/icons/CloudArrowUpIcon";
import { CloudBinaryIcon } from "iconkit/icons/CloudBinaryIcon";
import { CloudBoltIcon } from "iconkit/icons/CloudBoltIcon";
import { CloudBoltMoonIcon } from "iconkit/icons/CloudBoltMoonIcon";
import { CloudBoltSunIcon } from "iconkit/icons/CloudBoltSunIcon";
import { CloudCheckIcon } from "iconkit/icons/CloudCheckIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ClothesHangerIcon": ClothesHangerIcon,
  "CloudArrowDownIcon": CloudArrowDownIcon,
  "CloudArrowUpIcon": CloudArrowUpIcon,
  "CloudBinaryIcon": CloudBinaryIcon,
  "CloudBoltIcon": CloudBoltIcon,
  "CloudBoltMoonIcon": CloudBoltMoonIcon,
  "CloudBoltSunIcon": CloudBoltSunIcon,
  "CloudCheckIcon": CloudCheckIcon,
};
