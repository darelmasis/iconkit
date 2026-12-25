import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PhpIcon } from "iconkit/icons/PhpIcon";
import { PiIcon } from "iconkit/icons/PiIcon";
import { PianoIcon } from "iconkit/icons/PianoIcon";
import { PianoKeyboardIcon } from "iconkit/icons/PianoKeyboardIcon";
import { PickaxeIcon } from "iconkit/icons/PickaxeIcon";
import { PickleballIcon } from "iconkit/icons/PickleballIcon";
import { PictureInPictureIcon } from "iconkit/icons/PictureInPictureIcon";
import { PieIcon } from "iconkit/icons/PieIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PhpIcon": PhpIcon,
  "PiIcon": PiIcon,
  "PianoIcon": PianoIcon,
  "PianoKeyboardIcon": PianoKeyboardIcon,
  "PickaxeIcon": PickaxeIcon,
  "PickleballIcon": PickleballIcon,
  "PictureInPictureIcon": PictureInPictureIcon,
  "PieIcon": PieIcon,
};
