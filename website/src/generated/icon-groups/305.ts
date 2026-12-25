import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LeafyGreenIcon } from "iconkit/icons/LeafyGreenIcon";
import { LeanpubIcon } from "iconkit/icons/LeanpubIcon";
import { LeetcodeIcon } from "iconkit/icons/LeetcodeIcon";
import { LeftFromBracketIcon } from "iconkit/icons/LeftFromBracketIcon";
import { LeftFromDottedLineIcon } from "iconkit/icons/LeftFromDottedLineIcon";
import { LeftLongIcon } from "iconkit/icons/LeftLongIcon";
import { LeftLongToLineIcon } from "iconkit/icons/LeftLongToLineIcon";
import { LeftToBracketIcon } from "iconkit/icons/LeftToBracketIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LeafyGreenIcon": LeafyGreenIcon,
  "LeanpubIcon": LeanpubIcon,
  "LeetcodeIcon": LeetcodeIcon,
  "LeftFromBracketIcon": LeftFromBracketIcon,
  "LeftFromDottedLineIcon": LeftFromDottedLineIcon,
  "LeftLongIcon": LeftLongIcon,
  "LeftLongToLineIcon": LeftLongToLineIcon,
  "LeftToBracketIcon": LeftToBracketIcon,
};
