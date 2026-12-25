import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UpLongToLineIcon } from "iconkit/icons/UpLongToLineIcon";
import { UpRightIcon } from "iconkit/icons/UpRightIcon";
import { UpToBracketIcon } from "iconkit/icons/UpToBracketIcon";
import { UpToDottedLineIcon } from "iconkit/icons/UpToDottedLineIcon";
import { UploadIcon } from "iconkit/icons/UploadIcon";
import { UpsIcon } from "iconkit/icons/UpsIcon";
import { UpworkIcon } from "iconkit/icons/UpworkIcon";
import { UsbDriveIcon } from "iconkit/icons/UsbDriveIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UpLongToLineIcon": UpLongToLineIcon,
  "UpRightIcon": UpRightIcon,
  "UpToBracketIcon": UpToBracketIcon,
  "UpToDottedLineIcon": UpToDottedLineIcon,
  "UploadIcon": UploadIcon,
  "UpsIcon": UpsIcon,
  "UpworkIcon": UpworkIcon,
  "UsbDriveIcon": UsbDriveIcon,
};
