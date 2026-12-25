import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { EmberIcon } from "iconkit/icons/EmberIcon";
import { EmpireIcon } from "iconkit/icons/EmpireIcon";
import { EmptySetIcon } from "iconkit/icons/EmptySetIcon";
import { EngineExclamationIcon } from "iconkit/icons/EngineExclamationIcon";
import { EngineIcon } from "iconkit/icons/EngineIcon";
import { EnvelopeBadgeIcon } from "iconkit/icons/EnvelopeBadgeIcon";
import { EnvelopeCertificateIcon } from "iconkit/icons/EnvelopeCertificateIcon";
import { EnvelopeCircleCheckIcon } from "iconkit/icons/EnvelopeCircleCheckIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "EmberIcon": EmberIcon,
  "EmpireIcon": EmpireIcon,
  "EmptySetIcon": EmptySetIcon,
  "EngineExclamationIcon": EngineExclamationIcon,
  "EngineIcon": EngineIcon,
  "EnvelopeBadgeIcon": EnvelopeBadgeIcon,
  "EnvelopeCertificateIcon": EnvelopeCertificateIcon,
  "EnvelopeCircleCheckIcon": EnvelopeCircleCheckIcon,
};
