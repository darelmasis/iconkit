import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { EnvelopeCircleUserIcon } from "iconkit/icons/EnvelopeCircleUserIcon";
import { EnvelopeHeartIcon } from "iconkit/icons/EnvelopeHeartIcon";
import { EnvelopeIcon } from "iconkit/icons/EnvelopeIcon";
import { EnvelopeOpenDollarIcon } from "iconkit/icons/EnvelopeOpenDollarIcon";
import { EnvelopeOpenIcon } from "iconkit/icons/EnvelopeOpenIcon";
import { EnvelopeOpenTextIcon } from "iconkit/icons/EnvelopeOpenTextIcon";
import { EnvelopeSquareIcon } from "iconkit/icons/EnvelopeSquareIcon";
import { EnvelopesBulkIcon } from "iconkit/icons/EnvelopesBulkIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "EnvelopeCircleUserIcon": EnvelopeCircleUserIcon,
  "EnvelopeHeartIcon": EnvelopeHeartIcon,
  "EnvelopeIcon": EnvelopeIcon,
  "EnvelopeOpenDollarIcon": EnvelopeOpenDollarIcon,
  "EnvelopeOpenIcon": EnvelopeOpenIcon,
  "EnvelopeOpenTextIcon": EnvelopeOpenTextIcon,
  "EnvelopeSquareIcon": EnvelopeSquareIcon,
  "EnvelopesBulkIcon": EnvelopesBulkIcon,
};
