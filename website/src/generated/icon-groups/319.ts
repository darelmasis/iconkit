import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MagnifyingGlassLocationIcon } from "iconkit/icons/MagnifyingGlassLocationIcon";
import { MagnifyingGlassMinusIcon } from "iconkit/icons/MagnifyingGlassMinusIcon";
import { MagnifyingGlassMusicIcon } from "iconkit/icons/MagnifyingGlassMusicIcon";
import { MagnifyingGlassPlayIcon } from "iconkit/icons/MagnifyingGlassPlayIcon";
import { MagnifyingGlassPlusIcon } from "iconkit/icons/MagnifyingGlassPlusIcon";
import { MagnifyingGlassWaveformIcon } from "iconkit/icons/MagnifyingGlassWaveformIcon";
import { MailForwardIcon } from "iconkit/icons/MailForwardIcon";
import { MailReplyAllIcon } from "iconkit/icons/MailReplyAllIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MagnifyingGlassLocationIcon": MagnifyingGlassLocationIcon,
  "MagnifyingGlassMinusIcon": MagnifyingGlassMinusIcon,
  "MagnifyingGlassMusicIcon": MagnifyingGlassMusicIcon,
  "MagnifyingGlassPlayIcon": MagnifyingGlassPlayIcon,
  "MagnifyingGlassPlusIcon": MagnifyingGlassPlusIcon,
  "MagnifyingGlassWaveformIcon": MagnifyingGlassWaveformIcon,
  "MailForwardIcon": MailForwardIcon,
  "MailReplyAllIcon": MailReplyAllIcon,
};
