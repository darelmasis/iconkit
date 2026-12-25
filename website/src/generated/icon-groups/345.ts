import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { NoseIcon } from "iconkit/icons/NoseIcon";
import { NotEqualIcon } from "iconkit/icons/NotEqualIcon";
import { NotdefIcon } from "iconkit/icons/NotdefIcon";
import { NoteIcon } from "iconkit/icons/NoteIcon";
import { NoteMedicalIcon } from "iconkit/icons/NoteMedicalIcon";
import { NoteStickyIcon } from "iconkit/icons/NoteStickyIcon";
import { NotebookIcon } from "iconkit/icons/NotebookIcon";
import { NotesIcon } from "iconkit/icons/NotesIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "NoseIcon": NoseIcon,
  "NotEqualIcon": NotEqualIcon,
  "NotdefIcon": NotdefIcon,
  "NoteIcon": NoteIcon,
  "NoteMedicalIcon": NoteMedicalIcon,
  "NoteStickyIcon": NoteStickyIcon,
  "NotebookIcon": NotebookIcon,
  "NotesIcon": NotesIcon,
};
