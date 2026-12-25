import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { KeyboardLeftIcon } from "iconkit/icons/KeyboardLeftIcon";
import { KeycdnIcon } from "iconkit/icons/KeycdnIcon";
import { KeynoteIcon } from "iconkit/icons/KeynoteIcon";
import { KhandaIcon } from "iconkit/icons/KhandaIcon";
import { KickstarterIcon } from "iconkit/icons/KickstarterIcon";
import { KickstarterKIcon } from "iconkit/icons/KickstarterKIcon";
import { KidneysIcon } from "iconkit/icons/KidneysIcon";
import { KipSignIcon } from "iconkit/icons/KipSignIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "KeyboardLeftIcon": KeyboardLeftIcon,
  "KeycdnIcon": KeycdnIcon,
  "KeynoteIcon": KeynoteIcon,
  "KhandaIcon": KhandaIcon,
  "KickstarterIcon": KickstarterIcon,
  "KickstarterKIcon": KickstarterKIcon,
  "KidneysIcon": KidneysIcon,
  "KipSignIcon": KipSignIcon,
};
