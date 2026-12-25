import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CubeIcon } from "iconkit/icons/CubeIcon";
import { CubesIcon } from "iconkit/icons/CubesIcon";
import { CubesStackedIcon } from "iconkit/icons/CubesStackedIcon";
import { CucumberIcon } from "iconkit/icons/CucumberIcon";
import { CupStrawIcon } from "iconkit/icons/CupStrawIcon";
import { CupStrawSwooshIcon } from "iconkit/icons/CupStrawSwooshIcon";
import { CupcakeIcon } from "iconkit/icons/CupcakeIcon";
import { CurlingIcon } from "iconkit/icons/CurlingIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CubeIcon": CubeIcon,
  "CubesIcon": CubesIcon,
  "CubesStackedIcon": CubesStackedIcon,
  "CucumberIcon": CucumberIcon,
  "CupStrawIcon": CupStrawIcon,
  "CupStrawSwooshIcon": CupStrawSwooshIcon,
  "CupcakeIcon": CupcakeIcon,
  "CurlingIcon": CurlingIcon,
};
