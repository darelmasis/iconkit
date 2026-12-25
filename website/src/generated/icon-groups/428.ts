import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SignalMessengerIcon } from "iconkit/icons/SignalMessengerIcon";
import { SignalSlashIcon } from "iconkit/icons/SignalSlashIcon";
import { SignalStreamIcon } from "iconkit/icons/SignalStreamIcon";
import { SignalStreamSlashIcon } from "iconkit/icons/SignalStreamSlashIcon";
import { SignaporeDollarSignIcon } from "iconkit/icons/SignaporeDollarSignIcon";
import { SignatureIcon } from "iconkit/icons/SignatureIcon";
import { SignatureLockIcon } from "iconkit/icons/SignatureLockIcon";
import { SignatureSlashIcon } from "iconkit/icons/SignatureSlashIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SignalMessengerIcon": SignalMessengerIcon,
  "SignalSlashIcon": SignalSlashIcon,
  "SignalStreamIcon": SignalStreamIcon,
  "SignalStreamSlashIcon": SignalStreamSlashIcon,
  "SignaporeDollarSignIcon": SignaporeDollarSignIcon,
  "SignatureIcon": SignatureIcon,
  "SignatureLockIcon": SignatureLockIcon,
  "SignatureSlashIcon": SignatureSlashIcon,
};
