import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LevelDownAltIcon } from "iconkit/icons/LevelDownAltIcon";
import { LevelUpAltIcon } from "iconkit/icons/LevelUpAltIcon";
import { LibraIcon } from "iconkit/icons/LibraIcon";
import { LifeRingIcon } from "iconkit/icons/LifeRingIcon";
import { LightCeilingIcon } from "iconkit/icons/LightCeilingIcon";
import { LightEmergencyIcon } from "iconkit/icons/LightEmergencyIcon";
import { LightEmergencyOnIcon } from "iconkit/icons/LightEmergencyOnIcon";
import { LightSwitchIcon } from "iconkit/icons/LightSwitchIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LevelDownAltIcon": LevelDownAltIcon,
  "LevelUpAltIcon": LevelUpAltIcon,
  "LibraIcon": LibraIcon,
  "LifeRingIcon": LifeRingIcon,
  "LightCeilingIcon": LightCeilingIcon,
  "LightEmergencyIcon": LightEmergencyIcon,
  "LightEmergencyOnIcon": LightEmergencyOnIcon,
  "LightSwitchIcon": LightSwitchIcon,
};
