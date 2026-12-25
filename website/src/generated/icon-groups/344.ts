import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { NfcSymbolIcon } from "iconkit/icons/NfcSymbolIcon";
import { NfcTrashIcon } from "iconkit/icons/NfcTrashIcon";
import { NigiriIcon } from "iconkit/icons/NigiriIcon";
import { NimblrIcon } from "iconkit/icons/NimblrIcon";
import { NodeIcon } from "iconkit/icons/NodeIcon";
import { NodeJsIcon } from "iconkit/icons/NodeJsIcon";
import { NonBinaryIcon } from "iconkit/icons/NonBinaryIcon";
import { NorwegianKroneSignIcon } from "iconkit/icons/NorwegianKroneSignIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "NfcSymbolIcon": NfcSymbolIcon,
  "NfcTrashIcon": NfcTrashIcon,
  "NigiriIcon": NigiriIcon,
  "NimblrIcon": NimblrIcon,
  "NodeIcon": NodeIcon,
  "NodeJsIcon": NodeJsIcon,
  "NonBinaryIcon": NonBinaryIcon,
  "NorwegianKroneSignIcon": NorwegianKroneSignIcon,
};
