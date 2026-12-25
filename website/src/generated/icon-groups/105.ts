import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ChemexIcon } from "iconkit/icons/ChemexIcon";
import { CherriesIcon } from "iconkit/icons/CherriesIcon";
import { ChessBishopAltIcon } from "iconkit/icons/ChessBishopAltIcon";
import { ChessBishopIcon } from "iconkit/icons/ChessBishopIcon";
import { ChessBoardIcon } from "iconkit/icons/ChessBoardIcon";
import { ChessClockAltIcon } from "iconkit/icons/ChessClockAltIcon";
import { ChessClockIcon } from "iconkit/icons/ChessClockIcon";
import { ChessIcon } from "iconkit/icons/ChessIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ChemexIcon": ChemexIcon,
  "CherriesIcon": CherriesIcon,
  "ChessBishopAltIcon": ChessBishopAltIcon,
  "ChessBishopIcon": ChessBishopIcon,
  "ChessBoardIcon": ChessBoardIcon,
  "ChessClockAltIcon": ChessClockAltIcon,
  "ChessClockIcon": ChessClockIcon,
  "ChessIcon": ChessIcon,
};
