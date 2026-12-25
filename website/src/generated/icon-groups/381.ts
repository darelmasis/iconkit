import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PipeCollarIcon } from "iconkit/icons/PipeCollarIcon";
import { PipeIcon } from "iconkit/icons/PipeIcon";
import { PipeSectionIcon } from "iconkit/icons/PipeSectionIcon";
import { PipeSmokingIcon } from "iconkit/icons/PipeSmokingIcon";
import { PipeValveIcon } from "iconkit/icons/PipeValveIcon";
import { PiscesIcon } from "iconkit/icons/PiscesIcon";
import { PixIcon } from "iconkit/icons/PixIcon";
import { PixelfedIcon } from "iconkit/icons/PixelfedIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PipeCollarIcon": PipeCollarIcon,
  "PipeIcon": PipeIcon,
  "PipeSectionIcon": PipeSectionIcon,
  "PipeSmokingIcon": PipeSmokingIcon,
  "PipeValveIcon": PipeValveIcon,
  "PiscesIcon": PiscesIcon,
  "PixIcon": PixIcon,
  "PixelfedIcon": PixelfedIcon,
};
