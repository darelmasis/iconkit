import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { VolumeOffIcon } from "iconkit/icons/VolumeOffIcon";
import { VolumeSlashIcon } from "iconkit/icons/VolumeSlashIcon";
import { VrCardboardIcon } from "iconkit/icons/VrCardboardIcon";
import { VscoIcon } from "iconkit/icons/VscoIcon";
import { VuejsIcon } from "iconkit/icons/VuejsIcon";
import { W3cIcon } from "iconkit/icons/W3cIcon";
import { WIcon } from "iconkit/icons/WIcon";
import { WaffleIcon } from "iconkit/icons/WaffleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "VolumeOffIcon": VolumeOffIcon,
  "VolumeSlashIcon": VolumeSlashIcon,
  "VrCardboardIcon": VrCardboardIcon,
  "VscoIcon": VscoIcon,
  "VuejsIcon": VuejsIcon,
  "W3cIcon": W3cIcon,
  "WIcon": WIcon,
  "WaffleIcon": WaffleIcon,
};
