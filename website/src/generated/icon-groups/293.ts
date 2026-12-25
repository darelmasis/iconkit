import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { JIcon } from "iconkit/icons/JIcon";
import { JackOLanternIcon } from "iconkit/icons/JackOLanternIcon";
import { JarIcon } from "iconkit/icons/JarIcon";
import { JarWheatIcon } from "iconkit/icons/JarWheatIcon";
import { JavaIcon } from "iconkit/icons/JavaIcon";
import { JeansIcon } from "iconkit/icons/JeansIcon";
import { JeansStraightIcon } from "iconkit/icons/JeansStraightIcon";
import { JediIcon } from "iconkit/icons/JediIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "JIcon": JIcon,
  "JackOLanternIcon": JackOLanternIcon,
  "JarIcon": JarIcon,
  "JarWheatIcon": JarWheatIcon,
  "JavaIcon": JavaIcon,
  "JeansIcon": JeansIcon,
  "JeansStraightIcon": JeansStraightIcon,
  "JediIcon": JediIcon,
};
