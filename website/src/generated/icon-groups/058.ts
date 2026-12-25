import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BookFontIcon } from "iconkit/icons/BookFontIcon";
import { BookHeartIcon } from "iconkit/icons/BookHeartIcon";
import { BookIcon } from "iconkit/icons/BookIcon";
import { BookJournalWhillsIcon } from "iconkit/icons/BookJournalWhillsIcon";
import { BookLawIcon } from "iconkit/icons/BookLawIcon";
import { BookMedicalIcon } from "iconkit/icons/BookMedicalIcon";
import { BookOpenAltIcon } from "iconkit/icons/BookOpenAltIcon";
import { BookOpenIcon } from "iconkit/icons/BookOpenIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BookFontIcon": BookFontIcon,
  "BookHeartIcon": BookHeartIcon,
  "BookIcon": BookIcon,
  "BookJournalWhillsIcon": BookJournalWhillsIcon,
  "BookLawIcon": BookLawIcon,
  "BookMedicalIcon": BookMedicalIcon,
  "BookOpenAltIcon": BookOpenAltIcon,
  "BookOpenIcon": BookOpenIcon,
};
