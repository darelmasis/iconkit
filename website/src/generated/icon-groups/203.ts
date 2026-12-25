import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FaceMonocleIcon } from "iconkit/icons/FaceMonocleIcon";
import { FaceNauseatedIcon } from "iconkit/icons/FaceNauseatedIcon";
import { FaceNoseSteamIcon } from "iconkit/icons/FaceNoseSteamIcon";
import { FacePartyIcon } from "iconkit/icons/FacePartyIcon";
import { FacePensiveIcon } from "iconkit/icons/FacePensiveIcon";
import { FacePerseveringIcon } from "iconkit/icons/FacePerseveringIcon";
import { FacePleadingIcon } from "iconkit/icons/FacePleadingIcon";
import { FacePoutingIcon } from "iconkit/icons/FacePoutingIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FaceMonocleIcon": FaceMonocleIcon,
  "FaceNauseatedIcon": FaceNauseatedIcon,
  "FaceNoseSteamIcon": FaceNoseSteamIcon,
  "FacePartyIcon": FacePartyIcon,
  "FacePensiveIcon": FacePensiveIcon,
  "FacePerseveringIcon": FacePerseveringIcon,
  "FacePleadingIcon": FacePleadingIcon,
  "FacePoutingIcon": FacePoutingIcon,
};
