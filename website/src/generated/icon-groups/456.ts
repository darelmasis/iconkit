import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareWebAwesomeIcon } from "iconkit/icons/SquareWebAwesomeIcon";
import { SquareWebAwesomeStrokeIcon } from "iconkit/icons/SquareWebAwesomeStrokeIcon";
import { SquareWhatsappIcon } from "iconkit/icons/SquareWhatsappIcon";
import { SquareWonIcon } from "iconkit/icons/SquareWonIcon";
import { SquareXIcon } from "iconkit/icons/SquareXIcon";
import { SquareXTwitterIcon } from "iconkit/icons/SquareXTwitterIcon";
import { SquareXingIcon } from "iconkit/icons/SquareXingIcon";
import { SquareXmarkIcon } from "iconkit/icons/SquareXmarkIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareWebAwesomeIcon": SquareWebAwesomeIcon,
  "SquareWebAwesomeStrokeIcon": SquareWebAwesomeStrokeIcon,
  "SquareWhatsappIcon": SquareWhatsappIcon,
  "SquareWonIcon": SquareWonIcon,
  "SquareXIcon": SquareXIcon,
  "SquareXTwitterIcon": SquareXTwitterIcon,
  "SquareXingIcon": SquareXingIcon,
  "SquareXmarkIcon": SquareXmarkIcon,
};
