import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { EnvelopesIcon } from "iconkit/icons/EnvelopesIcon";
import { EnviraIcon } from "iconkit/icons/EnviraIcon";
import { EqualsIcon } from "iconkit/icons/EqualsIcon";
import { EraserIcon } from "iconkit/icons/EraserIcon";
import { ErlangIcon } from "iconkit/icons/ErlangIcon";
import { EscalatorIcon } from "iconkit/icons/EscalatorIcon";
import { EthereumIcon } from "iconkit/icons/EthereumIcon";
import { EthernetIcon } from "iconkit/icons/EthernetIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "EnvelopesIcon": EnvelopesIcon,
  "EnviraIcon": EnviraIcon,
  "EqualsIcon": EqualsIcon,
  "EraserIcon": EraserIcon,
  "ErlangIcon": ErlangIcon,
  "EscalatorIcon": EscalatorIcon,
  "EthereumIcon": EthereumIcon,
  "EthernetIcon": EthernetIcon,
};
