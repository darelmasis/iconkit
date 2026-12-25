import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UnlockAltIcon } from "iconkit/icons/UnlockAltIcon";
import { UnlockIcon } from "iconkit/icons/UnlockIcon";
import { UnrealEngineIcon } from "iconkit/icons/UnrealEngineIcon";
import { UnsplashIcon } from "iconkit/icons/UnsplashIcon";
import { UntappdIcon } from "iconkit/icons/UntappdIcon";
import { UpFromBracketIcon } from "iconkit/icons/UpFromBracketIcon";
import { UpFromDottedLineIcon } from "iconkit/icons/UpFromDottedLineIcon";
import { UpLeftIcon } from "iconkit/icons/UpLeftIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UnlockAltIcon": UnlockAltIcon,
  "UnlockIcon": UnlockIcon,
  "UnrealEngineIcon": UnrealEngineIcon,
  "UnsplashIcon": UnsplashIcon,
  "UntappdIcon": UntappdIcon,
  "UpFromBracketIcon": UpFromBracketIcon,
  "UpFromDottedLineIcon": UpFromDottedLineIcon,
  "UpLeftIcon": UpLeftIcon,
};
