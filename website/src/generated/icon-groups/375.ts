import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PhabricatorIcon } from "iconkit/icons/PhabricatorIcon";
import { PhoenixFrameworkIcon } from "iconkit/icons/PhoenixFrameworkIcon";
import { PhoenixSquadronIcon } from "iconkit/icons/PhoenixSquadronIcon";
import { PhoneAltIcon } from "iconkit/icons/PhoneAltIcon";
import { PhoneArrowDownIcon } from "iconkit/icons/PhoneArrowDownIcon";
import { PhoneArrowRightIcon } from "iconkit/icons/PhoneArrowRightIcon";
import { PhoneArrowUpIcon } from "iconkit/icons/PhoneArrowUpIcon";
import { PhoneConnectionIcon } from "iconkit/icons/PhoneConnectionIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PhabricatorIcon": PhabricatorIcon,
  "PhoenixFrameworkIcon": PhoenixFrameworkIcon,
  "PhoenixSquadronIcon": PhoenixSquadronIcon,
  "PhoneAltIcon": PhoneAltIcon,
  "PhoneArrowDownIcon": PhoneArrowDownIcon,
  "PhoneArrowRightIcon": PhoneArrowRightIcon,
  "PhoneArrowUpIcon": PhoneArrowUpIcon,
  "PhoneConnectionIcon": PhoneConnectionIcon,
};
