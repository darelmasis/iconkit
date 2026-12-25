import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { NapsterIcon } from "iconkit/icons/NapsterIcon";
import { NarwhalIcon } from "iconkit/icons/NarwhalIcon";
import { NasIcon } from "iconkit/icons/NasIcon";
import { NeosIcon } from "iconkit/icons/NeosIcon";
import { NestingDollsIcon } from "iconkit/icons/NestingDollsIcon";
import { NetworkWiredIcon } from "iconkit/icons/NetworkWiredIcon";
import { NeuterIcon } from "iconkit/icons/NeuterIcon";
import { NewspaperIcon } from "iconkit/icons/NewspaperIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "NapsterIcon": NapsterIcon,
  "NarwhalIcon": NarwhalIcon,
  "NasIcon": NasIcon,
  "NeosIcon": NeosIcon,
  "NestingDollsIcon": NestingDollsIcon,
  "NetworkWiredIcon": NetworkWiredIcon,
  "NeuterIcon": NeuterIcon,
  "NewspaperIcon": NewspaperIcon,
};
