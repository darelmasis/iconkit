import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AutoprefixerIcon } from "iconkit/icons/AutoprefixerIcon";
import { AvianexIcon } from "iconkit/icons/AvianexIcon";
import { AviatoIcon } from "iconkit/icons/AviatoIcon";
import { AvocadoIcon } from "iconkit/icons/AvocadoIcon";
import { AwardIcon } from "iconkit/icons/AwardIcon";
import { AwardSimpleIcon } from "iconkit/icons/AwardSimpleIcon";
import { AwsIcon } from "iconkit/icons/AwsIcon";
import { AxeBattleIcon } from "iconkit/icons/AxeBattleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AutoprefixerIcon": AutoprefixerIcon,
  "AvianexIcon": AvianexIcon,
  "AviatoIcon": AviatoIcon,
  "AvocadoIcon": AvocadoIcon,
  "AwardIcon": AwardIcon,
  "AwardSimpleIcon": AwardSimpleIcon,
  "AwsIcon": AwsIcon,
  "AxeBattleIcon": AxeBattleIcon,
};
