import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PassportIcon } from "iconkit/icons/PassportIcon";
import { PastafarianismIcon } from "iconkit/icons/PastafarianismIcon";
import { PatreonIcon } from "iconkit/icons/PatreonIcon";
import { PauseIcon } from "iconkit/icons/PauseIcon";
import { PawAltIcon } from "iconkit/icons/PawAltIcon";
import { PawClawsIcon } from "iconkit/icons/PawClawsIcon";
import { PawIcon } from "iconkit/icons/PawIcon";
import { PaypalIcon } from "iconkit/icons/PaypalIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PassportIcon": PassportIcon,
  "PastafarianismIcon": PastafarianismIcon,
  "PatreonIcon": PatreonIcon,
  "PauseIcon": PauseIcon,
  "PawAltIcon": PawAltIcon,
  "PawClawsIcon": PawClawsIcon,
  "PawIcon": PawIcon,
  "PaypalIcon": PaypalIcon,
};
