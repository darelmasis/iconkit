import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ListDropdownIcon } from "iconkit/icons/ListDropdownIcon";
import { ListIcon } from "iconkit/icons/ListIcon";
import { ListMusicIcon } from "iconkit/icons/ListMusicIcon";
import { ListRadioIcon } from "iconkit/icons/ListRadioIcon";
import { ListTimelineIcon } from "iconkit/icons/ListTimelineIcon";
import { ListTreeIcon } from "iconkit/icons/ListTreeIcon";
import { LitecoinSignIcon } from "iconkit/icons/LitecoinSignIcon";
import { LoaderIcon } from "iconkit/icons/LoaderIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ListDropdownIcon": ListDropdownIcon,
  "ListIcon": ListIcon,
  "ListMusicIcon": ListMusicIcon,
  "ListRadioIcon": ListRadioIcon,
  "ListTimelineIcon": ListTimelineIcon,
  "ListTreeIcon": ListTreeIcon,
  "LitecoinSignIcon": LitecoinSignIcon,
  "LoaderIcon": LoaderIcon,
};
