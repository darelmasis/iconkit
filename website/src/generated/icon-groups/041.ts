import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BanSmokingIcon } from "iconkit/icons/BanSmokingIcon";
import { BananaIcon } from "iconkit/icons/BananaIcon";
import { BandAidIcon } from "iconkit/icons/BandAidIcon";
import { BandcampIcon } from "iconkit/icons/BandcampIcon";
import { BangladeshiTakaSignIcon } from "iconkit/icons/BangladeshiTakaSignIcon";
import { BanjoIcon } from "iconkit/icons/BanjoIcon";
import { BankIcon } from "iconkit/icons/BankIcon";
import { BarChartIcon } from "iconkit/icons/BarChartIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BanSmokingIcon": BanSmokingIcon,
  "BananaIcon": BananaIcon,
  "BandAidIcon": BandAidIcon,
  "BandcampIcon": BandcampIcon,
  "BangladeshiTakaSignIcon": BangladeshiTakaSignIcon,
  "BanjoIcon": BanjoIcon,
  "BankIcon": BankIcon,
  "BarChartIcon": BarChartIcon,
};
