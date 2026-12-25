import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DiagramSubtaskIcon } from "iconkit/icons/DiagramSubtaskIcon";
import { DiagramSuccessorIcon } from "iconkit/icons/DiagramSuccessorIcon";
import { DiagramVennIcon } from "iconkit/icons/DiagramVennIcon";
import { DialHighIcon } from "iconkit/icons/DialHighIcon";
import { DialIcon } from "iconkit/icons/DialIcon";
import { DialLowIcon } from "iconkit/icons/DialLowIcon";
import { DialMaxIcon } from "iconkit/icons/DialMaxIcon";
import { DialMedIcon } from "iconkit/icons/DialMedIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DiagramSubtaskIcon": DiagramSubtaskIcon,
  "DiagramSuccessorIcon": DiagramSuccessorIcon,
  "DiagramVennIcon": DiagramVennIcon,
  "DialHighIcon": DialHighIcon,
  "DialIcon": DialIcon,
  "DialLowIcon": DialLowIcon,
  "DialMaxIcon": DialMaxIcon,
  "DialMedIcon": DialMedIcon,
};
