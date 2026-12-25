import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MicrophoneCirclePlusIcon } from "iconkit/icons/MicrophoneCirclePlusIcon";
import { MicrophoneCircleXmarkIcon } from "iconkit/icons/MicrophoneCircleXmarkIcon";
import { MicrophoneIcon } from "iconkit/icons/MicrophoneIcon";
import { MicrophoneSignalMeterIcon } from "iconkit/icons/MicrophoneSignalMeterIcon";
import { MicrophoneSlashIcon } from "iconkit/icons/MicrophoneSlashIcon";
import { MicrophoneStandIcon } from "iconkit/icons/MicrophoneStandIcon";
import { MicroscopeIcon } from "iconkit/icons/MicroscopeIcon";
import { MicrosoftIcon } from "iconkit/icons/MicrosoftIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MicrophoneCirclePlusIcon": MicrophoneCirclePlusIcon,
  "MicrophoneCircleXmarkIcon": MicrophoneCircleXmarkIcon,
  "MicrophoneIcon": MicrophoneIcon,
  "MicrophoneSignalMeterIcon": MicrophoneSignalMeterIcon,
  "MicrophoneSlashIcon": MicrophoneSlashIcon,
  "MicrophoneStandIcon": MicrophoneStandIcon,
  "MicroscopeIcon": MicroscopeIcon,
  "MicrosoftIcon": MicrosoftIcon,
};
