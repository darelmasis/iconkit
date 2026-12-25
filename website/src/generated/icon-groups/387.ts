import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PodiumStarIcon } from "iconkit/icons/PodiumStarIcon";
import { PokerChipIcon } from "iconkit/icons/PokerChipIcon";
import { PoliceBoxIcon } from "iconkit/icons/PoliceBoxIcon";
import { PolishZlotySignIcon } from "iconkit/icons/PolishZlotySignIcon";
import { PollHIcon } from "iconkit/icons/PollHIcon";
import { PollIcon } from "iconkit/icons/PollIcon";
import { PollPeopleIcon } from "iconkit/icons/PollPeopleIcon";
import { PompebledIcon } from "iconkit/icons/PompebledIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PodiumStarIcon": PodiumStarIcon,
  "PokerChipIcon": PokerChipIcon,
  "PoliceBoxIcon": PoliceBoxIcon,
  "PolishZlotySignIcon": PolishZlotySignIcon,
  "PollHIcon": PollHIcon,
  "PollIcon": PollIcon,
  "PollPeopleIcon": PollPeopleIcon,
  "PompebledIcon": PompebledIcon,
};
