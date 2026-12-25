import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SnowflakesIcon } from "iconkit/icons/SnowflakesIcon";
import { SnowmanIcon } from "iconkit/icons/SnowmanIcon";
import { SnowmobileBlankIcon } from "iconkit/icons/SnowmobileBlankIcon";
import { SnowplowIcon } from "iconkit/icons/SnowplowIcon";
import { SoapIcon } from "iconkit/icons/SoapIcon";
import { SocksIcon } from "iconkit/icons/SocksIcon";
import { SolanaIcon } from "iconkit/icons/SolanaIcon";
import { SolarPanelIcon } from "iconkit/icons/SolarPanelIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SnowflakesIcon": SnowflakesIcon,
  "SnowmanIcon": SnowmanIcon,
  "SnowmobileBlankIcon": SnowmobileBlankIcon,
  "SnowplowIcon": SnowplowIcon,
  "SoapIcon": SoapIcon,
  "SocksIcon": SocksIcon,
  "SolanaIcon": SolanaIcon,
  "SolarPanelIcon": SolarPanelIcon,
};
