import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GIcon } from "iconkit/icons/GIcon";
import { GalacticRepublicIcon } from "iconkit/icons/GalacticRepublicIcon";
import { GalacticSenateIcon } from "iconkit/icons/GalacticSenateIcon";
import { GalaxyIcon } from "iconkit/icons/GalaxyIcon";
import { GalleryThumbnailsIcon } from "iconkit/icons/GalleryThumbnailsIcon";
import { GameBoardAltIcon } from "iconkit/icons/GameBoardAltIcon";
import { GameBoardIcon } from "iconkit/icons/GameBoardIcon";
import { GameConsoleHandheldCrankIcon } from "iconkit/icons/GameConsoleHandheldCrankIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GIcon": GIcon,
  "GalacticRepublicIcon": GalacticRepublicIcon,
  "GalacticSenateIcon": GalacticSenateIcon,
  "GalaxyIcon": GalaxyIcon,
  "GalleryThumbnailsIcon": GalleryThumbnailsIcon,
  "GameBoardAltIcon": GameBoardAltIcon,
  "GameBoardIcon": GameBoardIcon,
  "GameConsoleHandheldCrankIcon": GameConsoleHandheldCrankIcon,
};
