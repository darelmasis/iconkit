import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HeadSideGogglesIcon } from "iconkit/icons/HeadSideGogglesIcon";
import { HeadSideHeadphonesIcon } from "iconkit/icons/HeadSideHeadphonesIcon";
import { HeadSideHeartIcon } from "iconkit/icons/HeadSideHeartIcon";
import { HeadSideIcon } from "iconkit/icons/HeadSideIcon";
import { HeadSideMaskIcon } from "iconkit/icons/HeadSideMaskIcon";
import { HeadSideMedicalIcon } from "iconkit/icons/HeadSideMedicalIcon";
import { HeadSideSpeakIcon } from "iconkit/icons/HeadSideSpeakIcon";
import { HeadSideVirusIcon } from "iconkit/icons/HeadSideVirusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HeadSideGogglesIcon": HeadSideGogglesIcon,
  "HeadSideHeadphonesIcon": HeadSideHeadphonesIcon,
  "HeadSideHeartIcon": HeadSideHeartIcon,
  "HeadSideIcon": HeadSideIcon,
  "HeadSideMaskIcon": HeadSideMaskIcon,
  "HeadSideMedicalIcon": HeadSideMedicalIcon,
  "HeadSideSpeakIcon": HeadSideSpeakIcon,
  "HeadSideVirusIcon": HeadSideVirusIcon,
};
