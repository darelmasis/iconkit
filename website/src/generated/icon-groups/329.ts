import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MeterDropletIcon } from "iconkit/icons/MeterDropletIcon";
import { MeterFireIcon } from "iconkit/icons/MeterFireIcon";
import { MeterIcon } from "iconkit/icons/MeterIcon";
import { MicroblogIcon } from "iconkit/icons/MicroblogIcon";
import { MicrochipAiIcon } from "iconkit/icons/MicrochipAiIcon";
import { MicrochipIcon } from "iconkit/icons/MicrochipIcon";
import { MicrophoneAltIcon } from "iconkit/icons/MicrophoneAltIcon";
import { MicrophoneAltSlashIcon } from "iconkit/icons/MicrophoneAltSlashIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MeterDropletIcon": MeterDropletIcon,
  "MeterFireIcon": MeterFireIcon,
  "MeterIcon": MeterIcon,
  "MicroblogIcon": MicroblogIcon,
  "MicrochipAiIcon": MicrochipAiIcon,
  "MicrochipIcon": MicrochipIcon,
  "MicrophoneAltIcon": MicrophoneAltIcon,
  "MicrophoneAltSlashIcon": MicrophoneAltSlashIcon,
};
