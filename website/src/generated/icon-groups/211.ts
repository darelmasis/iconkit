import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FastForwardIcon } from "iconkit/icons/FastForwardIcon";
import { FaucetDripIcon } from "iconkit/icons/FaucetDripIcon";
import { FaucetIcon } from "iconkit/icons/FaucetIcon";
import { FaxIcon } from "iconkit/icons/FaxIcon";
import { FeatherAltIcon } from "iconkit/icons/FeatherAltIcon";
import { FeatherIcon } from "iconkit/icons/FeatherIcon";
import { FedexIcon } from "iconkit/icons/FedexIcon";
import { FediverseIcon } from "iconkit/icons/FediverseIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FastForwardIcon": FastForwardIcon,
  "FaucetDripIcon": FaucetDripIcon,
  "FaucetIcon": FaucetIcon,
  "FaxIcon": FaxIcon,
  "FeatherAltIcon": FeatherAltIcon,
  "FeatherIcon": FeatherIcon,
  "FedexIcon": FedexIcon,
  "FediverseIcon": FediverseIcon,
};
