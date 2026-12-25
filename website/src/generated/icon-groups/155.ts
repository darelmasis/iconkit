import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CompressIcon } from "iconkit/icons/CompressIcon";
import { CompressWideIcon } from "iconkit/icons/CompressWideIcon";
import { ComputerClassicIcon } from "iconkit/icons/ComputerClassicIcon";
import { ComputerIcon } from "iconkit/icons/ComputerIcon";
import { ComputerMouseButtonLeftIcon } from "iconkit/icons/ComputerMouseButtonLeftIcon";
import { ComputerMouseButtonRightIcon } from "iconkit/icons/ComputerMouseButtonRightIcon";
import { ComputerMouseIcon } from "iconkit/icons/ComputerMouseIcon";
import { ComputerMouseScrollwheelIcon } from "iconkit/icons/ComputerMouseScrollwheelIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CompressIcon": CompressIcon,
  "CompressWideIcon": CompressWideIcon,
  "ComputerClassicIcon": ComputerClassicIcon,
  "ComputerIcon": ComputerIcon,
  "ComputerMouseButtonLeftIcon": ComputerMouseButtonLeftIcon,
  "ComputerMouseButtonRightIcon": ComputerMouseButtonRightIcon,
  "ComputerMouseIcon": ComputerMouseIcon,
  "ComputerMouseScrollwheelIcon": ComputerMouseScrollwheelIcon,
};
