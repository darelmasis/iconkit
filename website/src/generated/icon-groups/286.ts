import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { IdBadgeIcon } from "iconkit/icons/IdBadgeIcon";
import { IdCardAltIcon } from "iconkit/icons/IdCardAltIcon";
import { IdealIcon } from "iconkit/icons/IdealIcon";
import { IglooIcon } from "iconkit/icons/IglooIcon";
import { IlsIcon } from "iconkit/icons/IlsIcon";
import { ImageBrokenIcon } from "iconkit/icons/ImageBrokenIcon";
import { ImageCircleArrowDownIcon } from "iconkit/icons/ImageCircleArrowDownIcon";
import { ImageCircleCheckIcon } from "iconkit/icons/ImageCircleCheckIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "IdBadgeIcon": IdBadgeIcon,
  "IdCardAltIcon": IdCardAltIcon,
  "IdealIcon": IdealIcon,
  "IglooIcon": IglooIcon,
  "IlsIcon": IlsIcon,
  "ImageBrokenIcon": ImageBrokenIcon,
  "ImageCircleArrowDownIcon": ImageCircleArrowDownIcon,
  "ImageCircleCheckIcon": ImageCircleCheckIcon,
};
