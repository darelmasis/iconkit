import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { OpencartIcon } from "iconkit/icons/OpencartIcon";
import { OpenidIcon } from "iconkit/icons/OpenidIcon";
import { OpenstreetmapIcon } from "iconkit/icons/OpenstreetmapIcon";
import { OpensuseIcon } from "iconkit/icons/OpensuseIcon";
import { OperaIcon } from "iconkit/icons/OperaIcon";
import { OpossumIcon } from "iconkit/icons/OpossumIcon";
import { OptinMonsterIcon } from "iconkit/icons/OptinMonsterIcon";
import { OptionIcon } from "iconkit/icons/OptionIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "OpencartIcon": OpencartIcon,
  "OpenidIcon": OpenidIcon,
  "OpenstreetmapIcon": OpenstreetmapIcon,
  "OpensuseIcon": OpensuseIcon,
  "OperaIcon": OperaIcon,
  "OpossumIcon": OpossumIcon,
  "OptinMonsterIcon": OptinMonsterIcon,
  "OptionIcon": OptionIcon,
};
