import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GooglePlusIcon } from "iconkit/icons/GooglePlusIcon";
import { GooglePlusSquareIcon } from "iconkit/icons/GooglePlusSquareIcon";
import { GoogleScholarIcon } from "iconkit/icons/GoogleScholarIcon";
import { GoogleWalletIcon } from "iconkit/icons/GoogleWalletIcon";
import { GopuramIcon } from "iconkit/icons/GopuramIcon";
import { GpuIcon } from "iconkit/icons/GpuIcon";
import { GraduationCapIcon } from "iconkit/icons/GraduationCapIcon";
import { GramophoneIcon } from "iconkit/icons/GramophoneIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GooglePlusIcon": GooglePlusIcon,
  "GooglePlusSquareIcon": GooglePlusSquareIcon,
  "GoogleScholarIcon": GoogleScholarIcon,
  "GoogleWalletIcon": GoogleWalletIcon,
  "GopuramIcon": GopuramIcon,
  "GpuIcon": GpuIcon,
  "GraduationCapIcon": GraduationCapIcon,
  "GramophoneIcon": GramophoneIcon,
};
