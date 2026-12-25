import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ExternalLinkAltIcon } from "iconkit/icons/ExternalLinkAltIcon";
import { ExternalLinkSquareAltIcon } from "iconkit/icons/ExternalLinkSquareAltIcon";
import { ExternalLinkSquareIcon } from "iconkit/icons/ExternalLinkSquareIcon";
import { EyeClosedIcon } from "iconkit/icons/EyeClosedIcon";
import { EyeDropperFullIcon } from "iconkit/icons/EyeDropperFullIcon";
import { EyeDropperHalfIcon } from "iconkit/icons/EyeDropperHalfIcon";
import { EyeDropperIcon } from "iconkit/icons/EyeDropperIcon";
import { EyeEvilIcon } from "iconkit/icons/EyeEvilIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ExternalLinkAltIcon": ExternalLinkAltIcon,
  "ExternalLinkSquareAltIcon": ExternalLinkSquareAltIcon,
  "ExternalLinkSquareIcon": ExternalLinkSquareIcon,
  "EyeClosedIcon": EyeClosedIcon,
  "EyeDropperFullIcon": EyeDropperFullIcon,
  "EyeDropperHalfIcon": EyeDropperHalfIcon,
  "EyeDropperIcon": EyeDropperIcon,
  "EyeEvilIcon": EyeEvilIcon,
};
