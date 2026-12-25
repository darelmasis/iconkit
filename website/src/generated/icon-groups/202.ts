import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceLaughIcon } from "iconkit/icons/FaceLaughIcon";
import { FaceLaughSquintIcon } from "iconkit/icons/FaceLaughSquintIcon";
import { FaceLaughWinkIcon } from "iconkit/icons/FaceLaughWinkIcon";
import { FaceLyingIcon } from "iconkit/icons/FaceLyingIcon";
import { FaceMaskIcon } from "iconkit/icons/FaceMaskIcon";
import { FaceMehBlankIcon } from "iconkit/icons/FaceMehBlankIcon";
import { FaceMehIcon } from "iconkit/icons/FaceMehIcon";
import { FaceMeltingIcon } from "iconkit/icons/FaceMeltingIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceLaughIcon": FaceLaughIcon,
  "FaceLaughSquintIcon": FaceLaughSquintIcon,
  "FaceLaughWinkIcon": FaceLaughWinkIcon,
  "FaceLyingIcon": FaceLyingIcon,
  "FaceMaskIcon": FaceMaskIcon,
  "FaceMehBlankIcon": FaceMehBlankIcon,
  "FaceMehIcon": FaceMehIcon,
  "FaceMeltingIcon": FaceMeltingIcon,
};
