import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ImageCirclePlusIcon } from "iconkit/icons/ImageCirclePlusIcon";
import { ImageCircleXmarkIcon } from "iconkit/icons/ImageCircleXmarkIcon";
import { ImageIcon } from "iconkit/icons/ImageIcon";
import { ImageLandscapeIcon } from "iconkit/icons/ImageLandscapeIcon";
import { ImageMusicIcon } from "iconkit/icons/ImageMusicIcon";
import { ImagePolaroidIcon } from "iconkit/icons/ImagePolaroidIcon";
import { ImagePolaroidUserIcon } from "iconkit/icons/ImagePolaroidUserIcon";
import { ImagePortraitIcon } from "iconkit/icons/ImagePortraitIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ImageCirclePlusIcon": ImageCirclePlusIcon,
  "ImageCircleXmarkIcon": ImageCircleXmarkIcon,
  "ImageIcon": ImageIcon,
  "ImageLandscapeIcon": ImageLandscapeIcon,
  "ImageMusicIcon": ImageMusicIcon,
  "ImagePolaroidIcon": ImagePolaroidIcon,
  "ImagePolaroidUserIcon": ImagePolaroidUserIcon,
  "ImagePortraitIcon": ImagePortraitIcon,
};
