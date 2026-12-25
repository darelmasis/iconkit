import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PumpImpellerIcon } from "iconkit/icons/PumpImpellerIcon";
import { PumpMedicalIcon } from "iconkit/icons/PumpMedicalIcon";
import { PumpSoapIcon } from "iconkit/icons/PumpSoapIcon";
import { PumpkinIcon } from "iconkit/icons/PumpkinIcon";
import { PushedIcon } from "iconkit/icons/PushedIcon";
import { PuzzleIcon } from "iconkit/icons/PuzzleIcon";
import { PuzzlePieceAltIcon } from "iconkit/icons/PuzzlePieceAltIcon";
import { PuzzlePieceIcon } from "iconkit/icons/PuzzlePieceIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PumpImpellerIcon": PumpImpellerIcon,
  "PumpMedicalIcon": PumpMedicalIcon,
  "PumpSoapIcon": PumpSoapIcon,
  "PumpkinIcon": PumpkinIcon,
  "PushedIcon": PushedIcon,
  "PuzzleIcon": PuzzleIcon,
  "PuzzlePieceAltIcon": PuzzlePieceAltIcon,
  "PuzzlePieceIcon": PuzzlePieceIcon,
};
