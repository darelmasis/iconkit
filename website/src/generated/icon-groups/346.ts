import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { NotesMedicalIcon } from "iconkit/icons/NotesMedicalIcon";
import { NotesStickyIcon } from "iconkit/icons/NotesStickyIcon";
import { NotionIcon } from "iconkit/icons/NotionIcon";
import { NpmIcon } from "iconkit/icons/NpmIcon";
import { Ns8Icon } from "iconkit/icons/Ns8Icon";
import { NutritionixIcon } from "iconkit/icons/NutritionixIcon";
import { OIcon } from "iconkit/icons/OIcon";
import { OarIcon } from "iconkit/icons/OarIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "NotesMedicalIcon": NotesMedicalIcon,
  "NotesStickyIcon": NotesStickyIcon,
  "NotionIcon": NotionIcon,
  "NpmIcon": NpmIcon,
  "Ns8Icon": Ns8Icon,
  "NutritionixIcon": NutritionixIcon,
  "OIcon": OIcon,
  "OarIcon": OarIcon,
};
