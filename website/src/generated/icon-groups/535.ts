import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Wifi1Icon } from "iconkit/icons/Wifi1Icon";
import { Wifi2Icon } from "iconkit/icons/Wifi2Icon";
import { WifiExclamationIcon } from "iconkit/icons/WifiExclamationIcon";
import { WifiIcon } from "iconkit/icons/WifiIcon";
import { WifiSlashIcon } from "iconkit/icons/WifiSlashIcon";
import { WikipediaWIcon } from "iconkit/icons/WikipediaWIcon";
import { WindCircleExclamationIcon } from "iconkit/icons/WindCircleExclamationIcon";
import { WindIcon } from "iconkit/icons/WindIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Wifi1Icon": Wifi1Icon,
  "Wifi2Icon": Wifi2Icon,
  "WifiExclamationIcon": WifiExclamationIcon,
  "WifiIcon": WifiIcon,
  "WifiSlashIcon": WifiSlashIcon,
  "WikipediaWIcon": WikipediaWIcon,
  "WindCircleExclamationIcon": WindCircleExclamationIcon,
  "WindIcon": WindIcon,
};
