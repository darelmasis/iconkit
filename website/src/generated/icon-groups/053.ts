import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BlackberryIcon } from "iconkit/icons/BlackberryIcon";
import { BlackboardIcon } from "iconkit/icons/BlackboardIcon";
import { BlanketFireIcon } from "iconkit/icons/BlanketFireIcon";
import { BlanketIcon } from "iconkit/icons/BlanketIcon";
import { BlenderIcon } from "iconkit/icons/BlenderIcon";
import { BlenderPhoneIcon } from "iconkit/icons/BlenderPhoneIcon";
import { BlindIcon } from "iconkit/icons/BlindIcon";
import { BlindsIcon } from "iconkit/icons/BlindsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BlackberryIcon": BlackberryIcon,
  "BlackboardIcon": BlackboardIcon,
  "BlanketFireIcon": BlanketFireIcon,
  "BlanketIcon": BlanketIcon,
  "BlenderIcon": BlenderIcon,
  "BlenderPhoneIcon": BlenderPhoneIcon,
  "BlindIcon": BlindIcon,
  "BlindsIcon": BlindsIcon,
};
