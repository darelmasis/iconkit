import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FilterIcon } from "iconkit/icons/FilterIcon";
import { FilterListIcon } from "iconkit/icons/FilterListIcon";
import { FilterSlashIcon } from "iconkit/icons/FilterSlashIcon";
import { FiltersIcon } from "iconkit/icons/FiltersIcon";
import { FingerprintIcon } from "iconkit/icons/FingerprintIcon";
import { FireAltIcon } from "iconkit/icons/FireAltIcon";
import { FireBurnerIcon } from "iconkit/icons/FireBurnerIcon";
import { FireExtinguisherIcon } from "iconkit/icons/FireExtinguisherIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FilterIcon": FilterIcon,
  "FilterListIcon": FilterListIcon,
  "FilterSlashIcon": FilterSlashIcon,
  "FiltersIcon": FiltersIcon,
  "FingerprintIcon": FingerprintIcon,
  "FireAltIcon": FireAltIcon,
  "FireBurnerIcon": FireBurnerIcon,
  "FireExtinguisherIcon": FireExtinguisherIcon,
};
