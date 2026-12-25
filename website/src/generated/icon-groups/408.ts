import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RouterIcon } from "iconkit/icons/RouterIcon";
import { Rows3Icon } from "iconkit/icons/Rows3Icon";
import { RowsIcon } from "iconkit/icons/RowsIcon";
import { RssSquareIcon } from "iconkit/icons/RssSquareIcon";
import { RugIcon } from "iconkit/icons/RugIcon";
import { RugbyBallIcon } from "iconkit/icons/RugbyBallIcon";
import { RulerCombinedIcon } from "iconkit/icons/RulerCombinedIcon";
import { RulerHorizontalIcon } from "iconkit/icons/RulerHorizontalIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RouterIcon": RouterIcon,
  "Rows3Icon": Rows3Icon,
  "RowsIcon": RowsIcon,
  "RssSquareIcon": RssSquareIcon,
  "RugIcon": RugIcon,
  "RugbyBallIcon": RugbyBallIcon,
  "RulerCombinedIcon": RulerCombinedIcon,
  "RulerHorizontalIcon": RulerHorizontalIcon,
};
