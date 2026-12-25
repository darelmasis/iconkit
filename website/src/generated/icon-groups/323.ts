import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MarsIcon } from "iconkit/icons/MarsIcon";
import { MarsStrokeHIcon } from "iconkit/icons/MarsStrokeHIcon";
import { MarsStrokeIcon } from "iconkit/icons/MarsStrokeIcon";
import { MarsStrokeUpIcon } from "iconkit/icons/MarsStrokeUpIcon";
import { MaskFaceIcon } from "iconkit/icons/MaskFaceIcon";
import { MaskIcon } from "iconkit/icons/MaskIcon";
import { MaskSnorkelIcon } from "iconkit/icons/MaskSnorkelIcon";
import { MaskVentilatorIcon } from "iconkit/icons/MaskVentilatorIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MarsIcon": MarsIcon,
  "MarsStrokeHIcon": MarsStrokeHIcon,
  "MarsStrokeIcon": MarsStrokeIcon,
  "MarsStrokeUpIcon": MarsStrokeUpIcon,
  "MaskFaceIcon": MaskFaceIcon,
  "MaskIcon": MaskIcon,
  "MaskSnorkelIcon": MaskSnorkelIcon,
  "MaskVentilatorIcon": MaskVentilatorIcon,
};
