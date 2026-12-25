import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AlgoliaIcon } from "iconkit/icons/AlgoliaIcon";
import { AlicornIcon } from "iconkit/icons/AlicornIcon";
import { Alien8bitIcon } from "iconkit/icons/Alien8bitIcon";
import { AlienIcon } from "iconkit/icons/AlienIcon";
import { AlignCenterIcon } from "iconkit/icons/AlignCenterIcon";
import { AlignJustifyIcon } from "iconkit/icons/AlignJustifyIcon";
import { AlignLeftIcon } from "iconkit/icons/AlignLeftIcon";
import { AlignRightIcon } from "iconkit/icons/AlignRightIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AlgoliaIcon": AlgoliaIcon,
  "AlicornIcon": AlicornIcon,
  "Alien8bitIcon": Alien8bitIcon,
  "AlienIcon": AlienIcon,
  "AlignCenterIcon": AlignCenterIcon,
  "AlignJustifyIcon": AlignJustifyIcon,
  "AlignLeftIcon": AlignLeftIcon,
  "AlignRightIcon": AlignRightIcon,
};
