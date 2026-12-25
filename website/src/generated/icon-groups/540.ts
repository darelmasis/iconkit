import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { XboxIcon } from "iconkit/icons/XboxIcon";
import { XingIcon } from "iconkit/icons/XingIcon";
import { XmarkLargeIcon } from "iconkit/icons/XmarkLargeIcon";
import { XmarksLinesIcon } from "iconkit/icons/XmarksLinesIcon";
import { XmppIcon } from "iconkit/icons/XmppIcon";
import { XrpIcon } from "iconkit/icons/XrpIcon";
import { XrplIcon } from "iconkit/icons/XrplIcon";
import { YCombinatorIcon } from "iconkit/icons/YCombinatorIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "XboxIcon": XboxIcon,
  "XingIcon": XingIcon,
  "XmarkLargeIcon": XmarkLargeIcon,
  "XmarksLinesIcon": XmarksLinesIcon,
  "XmppIcon": XmppIcon,
  "XrpIcon": XrpIcon,
  "XrplIcon": XrplIcon,
  "YCombinatorIcon": YCombinatorIcon,
};
