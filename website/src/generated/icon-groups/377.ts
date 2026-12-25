import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PhoneSquareAltIcon } from "iconkit/icons/PhoneSquareAltIcon";
import { PhoneSquareDownIcon } from "iconkit/icons/PhoneSquareDownIcon";
import { PhoneSquareIcon } from "iconkit/icons/PhoneSquareIcon";
import { PhoneVolumeIcon } from "iconkit/icons/PhoneVolumeIcon";
import { PhoneWaveformIcon } from "iconkit/icons/PhoneWaveformIcon";
import { PhoneXmarkIcon } from "iconkit/icons/PhoneXmarkIcon";
import { PhotoFilmIcon } from "iconkit/icons/PhotoFilmIcon";
import { PhotoFilmMusicIcon } from "iconkit/icons/PhotoFilmMusicIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PhoneSquareAltIcon": PhoneSquareAltIcon,
  "PhoneSquareDownIcon": PhoneSquareDownIcon,
  "PhoneSquareIcon": PhoneSquareIcon,
  "PhoneVolumeIcon": PhoneVolumeIcon,
  "PhoneWaveformIcon": PhoneWaveformIcon,
  "PhoneXmarkIcon": PhoneXmarkIcon,
  "PhotoFilmIcon": PhotoFilmIcon,
  "PhotoFilmMusicIcon": PhotoFilmMusicIcon,
};
