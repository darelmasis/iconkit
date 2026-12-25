import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AddIcon } from "iconkit/icons/AddIcon";
import { AddressBookIcon } from "iconkit/icons/AddressBookIcon";
import { AddressCardIcon } from "iconkit/icons/AddressCardIcon";
import { AdjustIcon } from "iconkit/icons/AdjustIcon";
import { AdnIcon } from "iconkit/icons/AdnIcon";
import { AdversalIcon } from "iconkit/icons/AdversalIcon";
import { AeropressIcon } from "iconkit/icons/AeropressIcon";
import { AffiliatethemeIcon } from "iconkit/icons/AffiliatethemeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AddIcon": AddIcon,
  "AddressBookIcon": AddressBookIcon,
  "AddressCardIcon": AddressCardIcon,
  "AdjustIcon": AdjustIcon,
  "AdnIcon": AdnIcon,
  "AdversalIcon": AdversalIcon,
  "AeropressIcon": AeropressIcon,
  "AffiliatethemeIcon": AffiliatethemeIcon,
};
