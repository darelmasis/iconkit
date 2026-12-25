import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CreativeCommonsNcJpIcon } from "iconkit/icons/CreativeCommonsNcJpIcon";
import { CreativeCommonsNdIcon } from "iconkit/icons/CreativeCommonsNdIcon";
import { CreativeCommonsPdAltIcon } from "iconkit/icons/CreativeCommonsPdAltIcon";
import { CreativeCommonsPdIcon } from "iconkit/icons/CreativeCommonsPdIcon";
import { CreativeCommonsRemixIcon } from "iconkit/icons/CreativeCommonsRemixIcon";
import { CreativeCommonsSaIcon } from "iconkit/icons/CreativeCommonsSaIcon";
import { CreativeCommonsSamplingIcon } from "iconkit/icons/CreativeCommonsSamplingIcon";
import { CreativeCommonsSamplingPlusIcon } from "iconkit/icons/CreativeCommonsSamplingPlusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CreativeCommonsNcJpIcon": CreativeCommonsNcJpIcon,
  "CreativeCommonsNdIcon": CreativeCommonsNdIcon,
  "CreativeCommonsPdAltIcon": CreativeCommonsPdAltIcon,
  "CreativeCommonsPdIcon": CreativeCommonsPdIcon,
  "CreativeCommonsRemixIcon": CreativeCommonsRemixIcon,
  "CreativeCommonsSaIcon": CreativeCommonsSaIcon,
  "CreativeCommonsSamplingIcon": CreativeCommonsSamplingIcon,
  "CreativeCommonsSamplingPlusIcon": CreativeCommonsSamplingPlusIcon,
};
