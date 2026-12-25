import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceWearyIcon } from "iconkit/icons/FaceWearyIcon";
import { FaceWoozyIcon } from "iconkit/icons/FaceWoozyIcon";
import { FaceWorriedIcon } from "iconkit/icons/FaceWorriedIcon";
import { FaceZanyIcon } from "iconkit/icons/FaceZanyIcon";
import { FaceZipperIcon } from "iconkit/icons/FaceZipperIcon";
import { FacebookFIcon } from "iconkit/icons/FacebookFIcon";
import { FacebookIcon } from "iconkit/icons/FacebookIcon";
import { FacebookMessengerIcon } from "iconkit/icons/FacebookMessengerIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceWearyIcon": FaceWearyIcon,
  "FaceWoozyIcon": FaceWoozyIcon,
  "FaceWorriedIcon": FaceWorriedIcon,
  "FaceZanyIcon": FaceZanyIcon,
  "FaceZipperIcon": FaceZipperIcon,
  "FacebookFIcon": FacebookFIcon,
  "FacebookIcon": FacebookIcon,
  "FacebookMessengerIcon": FacebookMessengerIcon,
};
