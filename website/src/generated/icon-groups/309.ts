import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LightbulbIcon } from "iconkit/icons/LightbulbIcon";
import { LightbulbMessageIcon } from "iconkit/icons/LightbulbMessageIcon";
import { LightbulbOnIcon } from "iconkit/icons/LightbulbOnIcon";
import { LightbulbSlashIcon } from "iconkit/icons/LightbulbSlashIcon";
import { LighthouseIcon } from "iconkit/icons/LighthouseIcon";
import { LightsHolidayIcon } from "iconkit/icons/LightsHolidayIcon";
import { LineColumnsIcon } from "iconkit/icons/LineColumnsIcon";
import { LineHeightIcon } from "iconkit/icons/LineHeightIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LightbulbIcon": LightbulbIcon,
  "LightbulbMessageIcon": LightbulbMessageIcon,
  "LightbulbOnIcon": LightbulbOnIcon,
  "LightbulbSlashIcon": LightbulbSlashIcon,
  "LighthouseIcon": LighthouseIcon,
  "LightsHolidayIcon": LightsHolidayIcon,
  "LineColumnsIcon": LineColumnsIcon,
  "LineHeightIcon": LineHeightIcon,
};
