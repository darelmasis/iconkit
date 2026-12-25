import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UTurnUpLeftIcon } from "iconkit/icons/UTurnUpLeftIcon";
import { UTurnUpRightIcon } from "iconkit/icons/UTurnUpRightIcon";
import { UberIcon } from "iconkit/icons/UberIcon";
import { UbuntuIcon } from "iconkit/icons/UbuntuIcon";
import { UfoBeamIcon } from "iconkit/icons/UfoBeamIcon";
import { UfoIcon } from "iconkit/icons/UfoIcon";
import { UikitIcon } from "iconkit/icons/UikitIcon";
import { UltralyticsHubIcon } from "iconkit/icons/UltralyticsHubIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UTurnUpLeftIcon": UTurnUpLeftIcon,
  "UTurnUpRightIcon": UTurnUpRightIcon,
  "UberIcon": UberIcon,
  "UbuntuIcon": UbuntuIcon,
  "UfoBeamIcon": UfoBeamIcon,
  "UfoIcon": UfoIcon,
  "UikitIcon": UikitIcon,
  "UltralyticsHubIcon": UltralyticsHubIcon,
};
