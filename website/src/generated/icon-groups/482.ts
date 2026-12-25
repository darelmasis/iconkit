import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TextHeightIcon } from "iconkit/icons/TextHeightIcon";
import { TextIcon } from "iconkit/icons/TextIcon";
import { TextSizeIcon } from "iconkit/icons/TextSizeIcon";
import { TextWidthIcon } from "iconkit/icons/TextWidthIcon";
import { TheRedYetiIcon } from "iconkit/icons/TheRedYetiIcon";
import { ThemecoIcon } from "iconkit/icons/ThemecoIcon";
import { ThemeisleIcon } from "iconkit/icons/ThemeisleIcon";
import { ThermometerIcon } from "iconkit/icons/ThermometerIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TextHeightIcon": TextHeightIcon,
  "TextIcon": TextIcon,
  "TextSizeIcon": TextSizeIcon,
  "TextWidthIcon": TextWidthIcon,
  "TheRedYetiIcon": TheRedYetiIcon,
  "ThemecoIcon": ThemecoIcon,
  "ThemeisleIcon": ThemeisleIcon,
  "ThermometerIcon": ThermometerIcon,
};
