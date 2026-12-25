import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GuaraniSignIcon } from "iconkit/icons/GuaraniSignIcon";
import { GuildedIcon } from "iconkit/icons/GuildedIcon";
import { GuitarElectricIcon } from "iconkit/icons/GuitarElectricIcon";
import { GuitarIcon } from "iconkit/icons/GuitarIcon";
import { GuitarsIcon } from "iconkit/icons/GuitarsIcon";
import { GulpIcon } from "iconkit/icons/GulpIcon";
import { GunIcon } from "iconkit/icons/GunIcon";
import { GunSlashIcon } from "iconkit/icons/GunSlashIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GuaraniSignIcon": GuaraniSignIcon,
  "GuildedIcon": GuildedIcon,
  "GuitarElectricIcon": GuitarElectricIcon,
  "GuitarIcon": GuitarIcon,
  "GuitarsIcon": GuitarsIcon,
  "GulpIcon": GulpIcon,
  "GunIcon": GunIcon,
  "GunSlashIcon": GunSlashIcon,
};
