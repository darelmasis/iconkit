import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Tally2Icon } from "iconkit/icons/Tally2Icon";
import { Tally3Icon } from "iconkit/icons/Tally3Icon";
import { Tally4Icon } from "iconkit/icons/Tally4Icon";
import { TallyIcon } from "iconkit/icons/TallyIcon";
import { TamaleIcon } from "iconkit/icons/TamaleIcon";
import { TankRecoveryIcon } from "iconkit/icons/TankRecoveryIcon";
import { TankWaterIcon } from "iconkit/icons/TankWaterIcon";
import { TapeIcon } from "iconkit/icons/TapeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Tally2Icon": Tally2Icon,
  "Tally3Icon": Tally3Icon,
  "Tally4Icon": Tally4Icon,
  "TallyIcon": TallyIcon,
  "TamaleIcon": TamaleIcon,
  "TankRecoveryIcon": TankRecoveryIcon,
  "TankWaterIcon": TankWaterIcon,
  "TapeIcon": TapeIcon,
};
