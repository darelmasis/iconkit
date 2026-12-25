import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AngryIcon } from "iconkit/icons/AngryIcon";
import { AngrycreativeIcon } from "iconkit/icons/AngrycreativeIcon";
import { AngularIcon } from "iconkit/icons/AngularIcon";
import { AnkhIcon } from "iconkit/icons/AnkhIcon";
import { AntIcon } from "iconkit/icons/AntIcon";
import { ApartmentIcon } from "iconkit/icons/ApartmentIcon";
import { ApertureIcon } from "iconkit/icons/ApertureIcon";
import { ApostropheIcon } from "iconkit/icons/ApostropheIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AngryIcon": AngryIcon,
  "AngrycreativeIcon": AngrycreativeIcon,
  "AngularIcon": AngularIcon,
  "AnkhIcon": AnkhIcon,
  "AntIcon": AntIcon,
  "ApartmentIcon": ApartmentIcon,
  "ApertureIcon": ApertureIcon,
  "ApostropheIcon": ApostropheIcon,
};
