import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FlaskIcon } from "iconkit/icons/FlaskIcon";
import { FlaskPoisonIcon } from "iconkit/icons/FlaskPoisonIcon";
import { FlaskPotionIcon } from "iconkit/icons/FlaskPotionIcon";
import { FlaskVialIcon } from "iconkit/icons/FlaskVialIcon";
import { FlatbreadIcon } from "iconkit/icons/FlatbreadIcon";
import { FlatbreadStuffedIcon } from "iconkit/icons/FlatbreadStuffedIcon";
import { FlickrIcon } from "iconkit/icons/FlickrIcon";
import { FlipboardIcon } from "iconkit/icons/FlipboardIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FlaskIcon": FlaskIcon,
  "FlaskPoisonIcon": FlaskPoisonIcon,
  "FlaskPotionIcon": FlaskPotionIcon,
  "FlaskVialIcon": FlaskVialIcon,
  "FlatbreadIcon": FlatbreadIcon,
  "FlatbreadStuffedIcon": FlatbreadStuffedIcon,
  "FlickrIcon": FlickrIcon,
  "FlipboardIcon": FlipboardIcon,
};
