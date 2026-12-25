import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LeftToDottedLineIcon } from "iconkit/icons/LeftToDottedLineIcon";
import { LemonIcon } from "iconkit/icons/LemonIcon";
import { LeoIcon } from "iconkit/icons/LeoIcon";
import { LessIcon } from "iconkit/icons/LessIcon";
import { LessThanEqualIcon } from "iconkit/icons/LessThanEqualIcon";
import { LessThanIcon } from "iconkit/icons/LessThanIcon";
import { LetsEncryptIcon } from "iconkit/icons/LetsEncryptIcon";
import { LetterboxdIcon } from "iconkit/icons/LetterboxdIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LeftToDottedLineIcon": LeftToDottedLineIcon,
  "LemonIcon": LemonIcon,
  "LeoIcon": LeoIcon,
  "LessIcon": LessIcon,
  "LessThanEqualIcon": LessThanEqualIcon,
  "LessThanIcon": LessThanIcon,
  "LetsEncryptIcon": LetsEncryptIcon,
  "LetterboxdIcon": LetterboxdIcon,
};
