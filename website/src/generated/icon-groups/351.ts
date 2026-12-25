import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { OldRepublicIcon } from "iconkit/icons/OldRepublicIcon";
import { OliveBranchIcon } from "iconkit/icons/OliveBranchIcon";
import { OliveIcon } from "iconkit/icons/OliveIcon";
import { OmIcon } from "iconkit/icons/OmIcon";
import { OmegaIcon } from "iconkit/icons/OmegaIcon";
import { OnionIcon } from "iconkit/icons/OnionIcon";
import { OpenCaptioningIcon } from "iconkit/icons/OpenCaptioningIcon";
import { OpenaiIcon } from "iconkit/icons/OpenaiIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "OldRepublicIcon": OldRepublicIcon,
  "OliveBranchIcon": OliveBranchIcon,
  "OliveIcon": OliveIcon,
  "OmIcon": OmIcon,
  "OmegaIcon": OmegaIcon,
  "OnionIcon": OnionIcon,
  "OpenCaptioningIcon": OpenCaptioningIcon,
  "OpenaiIcon": OpenaiIcon,
};
