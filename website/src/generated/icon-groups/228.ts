import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FistRaisedIcon } from "iconkit/icons/FistRaisedIcon";
import { FlagAltIcon } from "iconkit/icons/FlagAltIcon";
import { FlagCheckeredIcon } from "iconkit/icons/FlagCheckeredIcon";
import { FlagIcon } from "iconkit/icons/FlagIcon";
import { FlagPennantIcon } from "iconkit/icons/FlagPennantIcon";
import { FlagUsaIcon } from "iconkit/icons/FlagUsaIcon";
import { FlashlightIcon } from "iconkit/icons/FlashlightIcon";
import { FlaskGearIcon } from "iconkit/icons/FlaskGearIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FistRaisedIcon": FistRaisedIcon,
  "FlagAltIcon": FlagAltIcon,
  "FlagCheckeredIcon": FlagCheckeredIcon,
  "FlagIcon": FlagIcon,
  "FlagPennantIcon": FlagPennantIcon,
  "FlagUsaIcon": FlagUsaIcon,
  "FlashlightIcon": FlashlightIcon,
  "FlaskGearIcon": FlaskGearIcon,
};
