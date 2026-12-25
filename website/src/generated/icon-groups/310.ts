import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LineIcon } from "iconkit/icons/LineIcon";
import { LinesLeaningIcon } from "iconkit/icons/LinesLeaningIcon";
import { LinkBrokenIcon } from "iconkit/icons/LinkBrokenIcon";
import { LinkSimpleIcon } from "iconkit/icons/LinkSimpleIcon";
import { LinkSimpleSlashIcon } from "iconkit/icons/LinkSimpleSlashIcon";
import { LinkedinIcon } from "iconkit/icons/LinkedinIcon";
import { LinkedinInIcon } from "iconkit/icons/LinkedinInIcon";
import { LinktreeIcon } from "iconkit/icons/LinktreeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LineIcon": LineIcon,
  "LinesLeaningIcon": LinesLeaningIcon,
  "LinkBrokenIcon": LinkBrokenIcon,
  "LinkSimpleIcon": LinkSimpleIcon,
  "LinkSimpleSlashIcon": LinkSimpleSlashIcon,
  "LinkedinIcon": LinkedinIcon,
  "LinkedinInIcon": LinkedinInIcon,
  "LinktreeIcon": LinktreeIcon,
};
