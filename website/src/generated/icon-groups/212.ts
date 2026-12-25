import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FedoraIcon } from "iconkit/icons/FedoraIcon";
import { FeedIcon } from "iconkit/icons/FeedIcon";
import { FemaleIcon } from "iconkit/icons/FemaleIcon";
import { FenceIcon } from "iconkit/icons/FenceIcon";
import { FerrisWheelIcon } from "iconkit/icons/FerrisWheelIcon";
import { FerryIcon } from "iconkit/icons/FerryIcon";
import { FieldHockeyIcon } from "iconkit/icons/FieldHockeyIcon";
import { FieldHockeyStickIcon } from "iconkit/icons/FieldHockeyStickIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FedoraIcon": FedoraIcon,
  "FeedIcon": FeedIcon,
  "FemaleIcon": FemaleIcon,
  "FenceIcon": FenceIcon,
  "FerrisWheelIcon": FerrisWheelIcon,
  "FerryIcon": FerryIcon,
  "FieldHockeyIcon": FieldHockeyIcon,
  "FieldHockeyStickIcon": FieldHockeyStickIcon,
};
