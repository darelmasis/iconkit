import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ReactIcon } from "iconkit/icons/ReactIcon";
import { ReacteuropeIcon } from "iconkit/icons/ReacteuropeIcon";
import { ReadmeIcon } from "iconkit/icons/ReadmeIcon";
import { RebelIcon } from "iconkit/icons/RebelIcon";
import { ReceiptIcon } from "iconkit/icons/ReceiptIcon";
import { RecordVinylIcon } from "iconkit/icons/RecordVinylIcon";
import { Rectangle4kIcon } from "iconkit/icons/Rectangle4kIcon";
import { RectangleApiIcon } from "iconkit/icons/RectangleApiIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ReactIcon": ReactIcon,
  "ReacteuropeIcon": ReacteuropeIcon,
  "ReadmeIcon": ReadmeIcon,
  "RebelIcon": RebelIcon,
  "ReceiptIcon": ReceiptIcon,
  "RecordVinylIcon": RecordVinylIcon,
  "Rectangle4kIcon": Rectangle4kIcon,
  "RectangleApiIcon": RectangleApiIcon,
};
