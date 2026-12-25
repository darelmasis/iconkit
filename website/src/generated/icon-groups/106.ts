import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ChessKingAltIcon } from "iconkit/icons/ChessKingAltIcon";
import { ChessKingIcon } from "iconkit/icons/ChessKingIcon";
import { ChessKnightAltIcon } from "iconkit/icons/ChessKnightAltIcon";
import { ChessKnightIcon } from "iconkit/icons/ChessKnightIcon";
import { ChessPawnAltIcon } from "iconkit/icons/ChessPawnAltIcon";
import { ChessPawnIcon } from "iconkit/icons/ChessPawnIcon";
import { ChessQueenAltIcon } from "iconkit/icons/ChessQueenAltIcon";
import { ChessQueenIcon } from "iconkit/icons/ChessQueenIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ChessKingAltIcon": ChessKingAltIcon,
  "ChessKingIcon": ChessKingIcon,
  "ChessKnightAltIcon": ChessKnightAltIcon,
  "ChessKnightIcon": ChessKnightIcon,
  "ChessPawnAltIcon": ChessPawnAltIcon,
  "ChessPawnIcon": ChessPawnIcon,
  "ChessQueenAltIcon": ChessQueenAltIcon,
  "ChessQueenIcon": ChessQueenIcon,
};
