import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CityIcon } from "iconkit/icons/CityIcon";
import { ClapperboardIcon } from "iconkit/icons/ClapperboardIcon";
import { ClapperboardPlayIcon } from "iconkit/icons/ClapperboardPlayIcon";
import { ClarinetIcon } from "iconkit/icons/ClarinetIcon";
import { ClaudeIcon } from "iconkit/icons/ClaudeIcon";
import { ClawMarksIcon } from "iconkit/icons/ClawMarksIcon";
import { ClinicMedicalIcon } from "iconkit/icons/ClinicMedicalIcon";
import { ClipboardCheckIcon } from "iconkit/icons/ClipboardCheckIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CityIcon": CityIcon,
  "ClapperboardIcon": ClapperboardIcon,
  "ClapperboardPlayIcon": ClapperboardPlayIcon,
  "ClarinetIcon": ClarinetIcon,
  "ClaudeIcon": ClaudeIcon,
  "ClawMarksIcon": ClawMarksIcon,
  "ClinicMedicalIcon": ClinicMedicalIcon,
  "ClipboardCheckIcon": ClipboardCheckIcon,
};
