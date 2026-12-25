import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PersonSkiJumpingIcon } from "iconkit/icons/PersonSkiJumpingIcon";
import { PersonSkiLiftIcon } from "iconkit/icons/PersonSkiLiftIcon";
import { PersonSkiingIcon } from "iconkit/icons/PersonSkiingIcon";
import { PersonSkiingNordicIcon } from "iconkit/icons/PersonSkiingNordicIcon";
import { PersonSleddingIcon } from "iconkit/icons/PersonSleddingIcon";
import { PersonSnowboardingIcon } from "iconkit/icons/PersonSnowboardingIcon";
import { PersonSnowmobilingIcon } from "iconkit/icons/PersonSnowmobilingIcon";
import { PersonSoccerIcon } from "iconkit/icons/PersonSoccerIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PersonSkiJumpingIcon": PersonSkiJumpingIcon,
  "PersonSkiLiftIcon": PersonSkiLiftIcon,
  "PersonSkiingIcon": PersonSkiingIcon,
  "PersonSkiingNordicIcon": PersonSkiingNordicIcon,
  "PersonSleddingIcon": PersonSleddingIcon,
  "PersonSnowboardingIcon": PersonSnowboardingIcon,
  "PersonSnowmobilingIcon": PersonSnowmobilingIcon,
  "PersonSoccerIcon": PersonSoccerIcon,
};
