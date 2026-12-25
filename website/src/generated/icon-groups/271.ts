import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HelmetUnIcon } from "iconkit/icons/HelmetUnIcon";
import { HeptagonIcon } from "iconkit/icons/HeptagonIcon";
import { HexagonCheckIcon } from "iconkit/icons/HexagonCheckIcon";
import { HexagonDivideIcon } from "iconkit/icons/HexagonDivideIcon";
import { HexagonEqualsIcon } from "iconkit/icons/HexagonEqualsIcon";
import { HexagonExclamationIcon } from "iconkit/icons/HexagonExclamationIcon";
import { HexagonIcon } from "iconkit/icons/HexagonIcon";
import { HexagonImageIcon } from "iconkit/icons/HexagonImageIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HelmetUnIcon": HelmetUnIcon,
  "HeptagonIcon": HeptagonIcon,
  "HexagonCheckIcon": HexagonCheckIcon,
  "HexagonDivideIcon": HexagonDivideIcon,
  "HexagonEqualsIcon": HexagonEqualsIcon,
  "HexagonExclamationIcon": HexagonExclamationIcon,
  "HexagonIcon": HexagonIcon,
  "HexagonImageIcon": HexagonImageIcon,
};
