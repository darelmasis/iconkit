import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Store24Icon } from "iconkit/icons/Store24Icon";
import { StoreIcon } from "iconkit/icons/StoreIcon";
import { StoreLockIcon } from "iconkit/icons/StoreLockIcon";
import { StoreSlashIcon } from "iconkit/icons/StoreSlashIcon";
import { StorybookIcon } from "iconkit/icons/StorybookIcon";
import { StravaIcon } from "iconkit/icons/StravaIcon";
import { StrawberryIcon } from "iconkit/icons/StrawberryIcon";
import { StreetViewIcon } from "iconkit/icons/StreetViewIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Store24Icon": Store24Icon,
  "StoreIcon": StoreIcon,
  "StoreLockIcon": StoreLockIcon,
  "StoreSlashIcon": StoreSlashIcon,
  "StorybookIcon": StorybookIcon,
  "StravaIcon": StravaIcon,
  "StrawberryIcon": StrawberryIcon,
  "StreetViewIcon": StreetViewIcon,
};
