import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ClipboardClockIcon } from "iconkit/icons/ClipboardClockIcon";
import { ClipboardExclamationIcon } from "iconkit/icons/ClipboardExclamationIcon";
import { ClipboardIcon } from "iconkit/icons/ClipboardIcon";
import { ClipboardListCheckIcon } from "iconkit/icons/ClipboardListCheckIcon";
import { ClipboardListIcon } from "iconkit/icons/ClipboardListIcon";
import { ClipboardMedicalIcon } from "iconkit/icons/ClipboardMedicalIcon";
import { ClipboardPrescriptionIcon } from "iconkit/icons/ClipboardPrescriptionIcon";
import { ClipboardQuestionIcon } from "iconkit/icons/ClipboardQuestionIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ClipboardClockIcon": ClipboardClockIcon,
  "ClipboardExclamationIcon": ClipboardExclamationIcon,
  "ClipboardIcon": ClipboardIcon,
  "ClipboardListCheckIcon": ClipboardListCheckIcon,
  "ClipboardListIcon": ClipboardListIcon,
  "ClipboardMedicalIcon": ClipboardMedicalIcon,
  "ClipboardPrescriptionIcon": ClipboardPrescriptionIcon,
  "ClipboardQuestionIcon": ClipboardQuestionIcon,
};
