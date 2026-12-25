import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FileChartPieIcon } from "iconkit/icons/FileChartPieIcon";
import { FileCheckIcon } from "iconkit/icons/FileCheckIcon";
import { FileCircleCheckIcon } from "iconkit/icons/FileCircleCheckIcon";
import { FileCircleExclamationIcon } from "iconkit/icons/FileCircleExclamationIcon";
import { FileCircleInfoIcon } from "iconkit/icons/FileCircleInfoIcon";
import { FileCircleMinusIcon } from "iconkit/icons/FileCircleMinusIcon";
import { FileCirclePlusIcon } from "iconkit/icons/FileCirclePlusIcon";
import { FileCircleQuestionIcon } from "iconkit/icons/FileCircleQuestionIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FileChartPieIcon": FileChartPieIcon,
  "FileCheckIcon": FileCheckIcon,
  "FileCircleCheckIcon": FileCircleCheckIcon,
  "FileCircleExclamationIcon": FileCircleExclamationIcon,
  "FileCircleInfoIcon": FileCircleInfoIcon,
  "FileCircleMinusIcon": FileCircleMinusIcon,
  "FileCirclePlusIcon": FileCirclePlusIcon,
  "FileCircleQuestionIcon": FileCircleQuestionIcon,
};
