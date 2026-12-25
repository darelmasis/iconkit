import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SpaceStationMoonIcon } from "iconkit/icons/SpaceStationMoonIcon";
import { SpadeIcon } from "iconkit/icons/SpadeIcon";
import { SparkleIcon } from "iconkit/icons/SparkleIcon";
import { SparklesIcon } from "iconkit/icons/SparklesIcon";
import { SpeakapIcon } from "iconkit/icons/SpeakapIcon";
import { SpeakerDeckIcon } from "iconkit/icons/SpeakerDeckIcon";
import { SpeakerIcon } from "iconkit/icons/SpeakerIcon";
import { SpeakersIcon } from "iconkit/icons/SpeakersIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SpaceStationMoonIcon": SpaceStationMoonIcon,
  "SpadeIcon": SpadeIcon,
  "SparkleIcon": SparkleIcon,
  "SparklesIcon": SparklesIcon,
  "SpeakapIcon": SpeakapIcon,
  "SpeakerDeckIcon": SpeakerDeckIcon,
  "SpeakerIcon": SpeakerIcon,
  "SpeakersIcon": SpeakersIcon,
};
