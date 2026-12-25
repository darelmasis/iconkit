import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MailboxIconLight as MailboxIconLightClassic, MailboxIconRegular as MailboxIconRegularClassic, MailboxIconSolid as MailboxIconSolidClassic, MailboxIconThin as MailboxIconThinClassic } from "../static/classic/m.js";
import { MailboxIconDefault as MailboxIconDefaultDuotone, MailboxIconLight as MailboxIconLightDuotone, MailboxIconRegular as MailboxIconRegularDuotone, MailboxIconThin as MailboxIconThinDuotone } from "../static/duotone/m.js";
import { MailboxIconLight as MailboxIconLightSharp, MailboxIconRegular as MailboxIconRegularSharp, MailboxIconSolid as MailboxIconSolidSharp, MailboxIconThin as MailboxIconThinSharp } from "../static/sharp/m.js";
import { MailboxIconLight as MailboxIconLightSharpDuotone, MailboxIconRegular as MailboxIconRegularSharpDuotone, MailboxIconSolid as MailboxIconSolidSharpDuotone, MailboxIconThin as MailboxIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MailboxIconLightClassic,
    "regular": MailboxIconRegularClassic,
    "solid": MailboxIconSolidClassic,
    "thin": MailboxIconThinClassic,
  },
  "duotone": {
    "default": MailboxIconDefaultDuotone,
    "light": MailboxIconLightDuotone,
    "regular": MailboxIconRegularDuotone,
    "thin": MailboxIconThinDuotone,
  },
  "sharp": {
    "light": MailboxIconLightSharp,
    "regular": MailboxIconRegularSharp,
    "solid": MailboxIconSolidSharp,
    "thin": MailboxIconThinSharp,
  },
  "sharp-duotone": {
    "light": MailboxIconLightSharpDuotone,
    "regular": MailboxIconRegularSharpDuotone,
    "solid": MailboxIconSolidSharpDuotone,
    "thin": MailboxIconThinSharpDuotone,
  },
};

export const MailboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
