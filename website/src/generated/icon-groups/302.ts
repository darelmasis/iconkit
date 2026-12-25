import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LandmarkMagnifyingGlassIcon } from "iconkit/icons/LandmarkMagnifyingGlassIcon";
import { LanguageIcon } from "iconkit/icons/LanguageIcon";
import { LaptopArrowDownIcon } from "iconkit/icons/LaptopArrowDownIcon";
import { LaptopBinaryIcon } from "iconkit/icons/LaptopBinaryIcon";
import { LaptopCodeIcon } from "iconkit/icons/LaptopCodeIcon";
import { LaptopFileIcon } from "iconkit/icons/LaptopFileIcon";
import { LaptopIcon } from "iconkit/icons/LaptopIcon";
import { LaptopMedicalIcon } from "iconkit/icons/LaptopMedicalIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LandmarkMagnifyingGlassIcon": LandmarkMagnifyingGlassIcon,
  "LanguageIcon": LanguageIcon,
  "LaptopArrowDownIcon": LaptopArrowDownIcon,
  "LaptopBinaryIcon": LaptopBinaryIcon,
  "LaptopCodeIcon": LaptopCodeIcon,
  "LaptopFileIcon": LaptopFileIcon,
  "LaptopIcon": LaptopIcon,
  "LaptopMedicalIcon": LaptopMedicalIcon,
};
