import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FilmCanisterIcon } from "iconkit/icons/FilmCanisterIcon";
import { FilmIcon } from "iconkit/icons/FilmIcon";
import { FilmMusicIcon } from "iconkit/icons/FilmMusicIcon";
import { FilmSlashIcon } from "iconkit/icons/FilmSlashIcon";
import { FilmStackIcon } from "iconkit/icons/FilmStackIcon";
import { FilmsIcon } from "iconkit/icons/FilmsIcon";
import { FilterCircleDollarIcon } from "iconkit/icons/FilterCircleDollarIcon";
import { FilterCircleXmarkIcon } from "iconkit/icons/FilterCircleXmarkIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FilmCanisterIcon": FilmCanisterIcon,
  "FilmIcon": FilmIcon,
  "FilmMusicIcon": FilmMusicIcon,
  "FilmSlashIcon": FilmSlashIcon,
  "FilmStackIcon": FilmStackIcon,
  "FilmsIcon": FilmsIcon,
  "FilterCircleDollarIcon": FilterCircleDollarIcon,
  "FilterCircleXmarkIcon": FilterCircleXmarkIcon,
};
