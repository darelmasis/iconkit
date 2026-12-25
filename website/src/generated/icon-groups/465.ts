import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { StumbleuponIcon } from "iconkit/icons/StumbleuponIcon";
import { SubscriptIcon } from "iconkit/icons/SubscriptIcon";
import { SubstackIcon } from "iconkit/icons/SubstackIcon";
import { SubtitlesIcon } from "iconkit/icons/SubtitlesIcon";
import { SubtitlesSlashIcon } from "iconkit/icons/SubtitlesSlashIcon";
import { SubwayIcon } from "iconkit/icons/SubwayIcon";
import { SubwayTunnelIcon } from "iconkit/icons/SubwayTunnelIcon";
import { SuitcaseIcon } from "iconkit/icons/SuitcaseIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "StumbleuponIcon": StumbleuponIcon,
  "SubscriptIcon": SubscriptIcon,
  "SubstackIcon": SubstackIcon,
  "SubtitlesIcon": SubtitlesIcon,
  "SubtitlesSlashIcon": SubtitlesSlashIcon,
  "SubwayIcon": SubwayIcon,
  "SubwayTunnelIcon": SubwayTunnelIcon,
  "SuitcaseIcon": SuitcaseIcon,
};
