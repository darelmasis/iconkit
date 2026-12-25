import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceThinkingIcon } from "iconkit/icons/FaceThinkingIcon";
import { FaceTiredIcon } from "iconkit/icons/FaceTiredIcon";
import { FaceTissueIcon } from "iconkit/icons/FaceTissueIcon";
import { FaceTongueMoneyIcon } from "iconkit/icons/FaceTongueMoneyIcon";
import { FaceTongueSweatIcon } from "iconkit/icons/FaceTongueSweatIcon";
import { FaceUnamusedIcon } from "iconkit/icons/FaceUnamusedIcon";
import { FaceViewfinderIcon } from "iconkit/icons/FaceViewfinderIcon";
import { FaceVomitIcon } from "iconkit/icons/FaceVomitIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceThinkingIcon": FaceThinkingIcon,
  "FaceTiredIcon": FaceTiredIcon,
  "FaceTissueIcon": FaceTissueIcon,
  "FaceTongueMoneyIcon": FaceTongueMoneyIcon,
  "FaceTongueSweatIcon": FaceTongueSweatIcon,
  "FaceUnamusedIcon": FaceUnamusedIcon,
  "FaceViewfinderIcon": FaceViewfinderIcon,
  "FaceVomitIcon": FaceVomitIcon,
};
