import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { VnvIcon } from "iconkit/icons/VnvIcon";
import { VoicemailIcon } from "iconkit/icons/VoicemailIcon";
import { VolcanoIcon } from "iconkit/icons/VolcanoIcon";
import { VolleyballIcon } from "iconkit/icons/VolleyballIcon";
import { VolumeDownIcon } from "iconkit/icons/VolumeDownIcon";
import { VolumeHighIcon } from "iconkit/icons/VolumeHighIcon";
import { VolumeIcon } from "iconkit/icons/VolumeIcon";
import { VolumeMuteIcon } from "iconkit/icons/VolumeMuteIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "VnvIcon": VnvIcon,
  "VoicemailIcon": VoicemailIcon,
  "VolcanoIcon": VolcanoIcon,
  "VolleyballIcon": VolleyballIcon,
  "VolumeDownIcon": VolumeDownIcon,
  "VolumeHighIcon": VolumeHighIcon,
  "VolumeIcon": VolumeIcon,
  "VolumeMuteIcon": VolumeMuteIcon,
};
