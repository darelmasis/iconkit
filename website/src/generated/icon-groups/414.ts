import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ScooterIcon } from "iconkit/icons/ScooterIcon";
import { ScorpioIcon } from "iconkit/icons/ScorpioIcon";
import { ScreenUsersIcon } from "iconkit/icons/ScreenUsersIcon";
import { ScreencastIcon } from "iconkit/icons/ScreencastIcon";
import { ScreenpalIcon } from "iconkit/icons/ScreenpalIcon";
import { ScrewdriverIcon } from "iconkit/icons/ScrewdriverIcon";
import { ScrewdriverWrenchIcon } from "iconkit/icons/ScrewdriverWrenchIcon";
import { ScribbleIcon } from "iconkit/icons/ScribbleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ScooterIcon": ScooterIcon,
  "ScorpioIcon": ScorpioIcon,
  "ScreenUsersIcon": ScreenUsersIcon,
  "ScreencastIcon": ScreencastIcon,
  "ScreenpalIcon": ScreenpalIcon,
  "ScrewdriverIcon": ScrewdriverIcon,
  "ScrewdriverWrenchIcon": ScrewdriverWrenchIcon,
  "ScribbleIcon": ScribbleIcon,
};
