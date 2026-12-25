import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CloudXmarkIcon } from "iconkit/icons/CloudXmarkIcon";
import { CloudflareIcon } from "iconkit/icons/CloudflareIcon";
import { CloudsIcon } from "iconkit/icons/CloudsIcon";
import { CloudsMoonIcon } from "iconkit/icons/CloudsMoonIcon";
import { CloudsSunIcon } from "iconkit/icons/CloudsSunIcon";
import { CloudscaleIcon } from "iconkit/icons/CloudscaleIcon";
import { CloudsmithIcon } from "iconkit/icons/CloudsmithIcon";
import { CloudversifyIcon } from "iconkit/icons/CloudversifyIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CloudXmarkIcon": CloudXmarkIcon,
  "CloudflareIcon": CloudflareIcon,
  "CloudsIcon": CloudsIcon,
  "CloudsMoonIcon": CloudsMoonIcon,
  "CloudsSunIcon": CloudsSunIcon,
  "CloudscaleIcon": CloudscaleIcon,
  "CloudsmithIcon": CloudsmithIcon,
  "CloudversifyIcon": CloudversifyIcon,
};
