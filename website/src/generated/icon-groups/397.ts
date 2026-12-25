import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RectangleBetaIcon } from "iconkit/icons/RectangleBetaIcon";
import { RectangleCodeIcon } from "iconkit/icons/RectangleCodeIcon";
import { RectangleHdrIcon } from "iconkit/icons/RectangleHdrIcon";
import { RectangleHistoryCirclePlusIcon } from "iconkit/icons/RectangleHistoryCirclePlusIcon";
import { RectangleHistoryCircleUserIcon } from "iconkit/icons/RectangleHistoryCircleUserIcon";
import { RectangleHistoryIcon } from "iconkit/icons/RectangleHistoryIcon";
import { RectangleIcon } from "iconkit/icons/RectangleIcon";
import { RectangleIrcIcon } from "iconkit/icons/RectangleIrcIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RectangleBetaIcon": RectangleBetaIcon,
  "RectangleCodeIcon": RectangleCodeIcon,
  "RectangleHdrIcon": RectangleHdrIcon,
  "RectangleHistoryCirclePlusIcon": RectangleHistoryCirclePlusIcon,
  "RectangleHistoryCircleUserIcon": RectangleHistoryCircleUserIcon,
  "RectangleHistoryIcon": RectangleHistoryIcon,
  "RectangleIcon": RectangleIcon,
  "RectangleIrcIcon": RectangleIrcIcon,
};
