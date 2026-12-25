import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TransformerBoltIcon } from "iconkit/icons/TransformerBoltIcon";
import { TransgenderIcon } from "iconkit/icons/TransgenderIcon";
import { TransmissionIcon } from "iconkit/icons/TransmissionIcon";
import { Transporter1Icon } from "iconkit/icons/Transporter1Icon";
import { Transporter2Icon } from "iconkit/icons/Transporter2Icon";
import { Transporter3Icon } from "iconkit/icons/Transporter3Icon";
import { Transporter4Icon } from "iconkit/icons/Transporter4Icon";
import { Transporter5Icon } from "iconkit/icons/Transporter5Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TransformerBoltIcon": TransformerBoltIcon,
  "TransgenderIcon": TransgenderIcon,
  "TransmissionIcon": TransmissionIcon,
  "Transporter1Icon": Transporter1Icon,
  "Transporter2Icon": Transporter2Icon,
  "Transporter3Icon": Transporter3Icon,
  "Transporter4Icon": Transporter4Icon,
  "Transporter5Icon": Transporter5Icon,
};
