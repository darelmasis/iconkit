import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HashnodeIcon } from "iconkit/icons/HashnodeIcon";
import { HashtagIcon } from "iconkit/icons/HashtagIcon";
import { HashtagLockIcon } from "iconkit/icons/HashtagLockIcon";
import { HatBeachIcon } from "iconkit/icons/HatBeachIcon";
import { HatChefIcon } from "iconkit/icons/HatChefIcon";
import { HatCowboyIcon } from "iconkit/icons/HatCowboyIcon";
import { HatCowboySideIcon } from "iconkit/icons/HatCowboySideIcon";
import { HatSantaIcon } from "iconkit/icons/HatSantaIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HashnodeIcon": HashnodeIcon,
  "HashtagIcon": HashtagIcon,
  "HashtagLockIcon": HashtagLockIcon,
  "HatBeachIcon": HatBeachIcon,
  "HatChefIcon": HatChefIcon,
  "HatCowboyIcon": HatCowboyIcon,
  "HatCowboySideIcon": HatCowboySideIcon,
  "HatSantaIcon": HatSantaIcon,
};
