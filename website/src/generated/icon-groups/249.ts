import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GolfFlagHoleIcon } from "iconkit/icons/GolfFlagHoleIcon";
import { GoodreadsGIcon } from "iconkit/icons/GoodreadsGIcon";
import { GoodreadsIcon } from "iconkit/icons/GoodreadsIcon";
import { GoogleDriveIcon } from "iconkit/icons/GoogleDriveIcon";
import { GoogleIcon } from "iconkit/icons/GoogleIcon";
import { GooglePayIcon } from "iconkit/icons/GooglePayIcon";
import { GooglePlayIcon } from "iconkit/icons/GooglePlayIcon";
import { GooglePlusGIcon } from "iconkit/icons/GooglePlusGIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GolfFlagHoleIcon": GolfFlagHoleIcon,
  "GoodreadsGIcon": GoodreadsGIcon,
  "GoodreadsIcon": GoodreadsIcon,
  "GoogleDriveIcon": GoogleDriveIcon,
  "GoogleIcon": GoogleIcon,
  "GooglePayIcon": GooglePayIcon,
  "GooglePlayIcon": GooglePlayIcon,
  "GooglePlusGIcon": GooglePlusGIcon,
};
