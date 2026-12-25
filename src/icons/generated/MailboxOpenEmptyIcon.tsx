import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MailboxOpenEmptyIconLight as MailboxOpenEmptyIconLightClassic, MailboxOpenEmptyIconRegular as MailboxOpenEmptyIconRegularClassic, MailboxOpenEmptyIconSolid as MailboxOpenEmptyIconSolidClassic, MailboxOpenEmptyIconThin as MailboxOpenEmptyIconThinClassic } from "../static/classic/m.js";
import { MailboxOpenEmptyIconDefault as MailboxOpenEmptyIconDefaultDuotone, MailboxOpenEmptyIconLight as MailboxOpenEmptyIconLightDuotone, MailboxOpenEmptyIconRegular as MailboxOpenEmptyIconRegularDuotone, MailboxOpenEmptyIconThin as MailboxOpenEmptyIconThinDuotone } from "../static/duotone/m.js";
import { MailboxOpenEmptyIconLight as MailboxOpenEmptyIconLightSharp, MailboxOpenEmptyIconRegular as MailboxOpenEmptyIconRegularSharp, MailboxOpenEmptyIconSolid as MailboxOpenEmptyIconSolidSharp, MailboxOpenEmptyIconThin as MailboxOpenEmptyIconThinSharp } from "../static/sharp/m.js";
import { MailboxOpenEmptyIconLight as MailboxOpenEmptyIconLightSharpDuotone, MailboxOpenEmptyIconRegular as MailboxOpenEmptyIconRegularSharpDuotone, MailboxOpenEmptyIconSolid as MailboxOpenEmptyIconSolidSharpDuotone, MailboxOpenEmptyIconThin as MailboxOpenEmptyIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MailboxOpenEmptyIconLightClassic,
    "regular": MailboxOpenEmptyIconRegularClassic,
    "solid": MailboxOpenEmptyIconSolidClassic,
    "thin": MailboxOpenEmptyIconThinClassic,
  },
  "duotone": {
    "default": MailboxOpenEmptyIconDefaultDuotone,
    "light": MailboxOpenEmptyIconLightDuotone,
    "regular": MailboxOpenEmptyIconRegularDuotone,
    "thin": MailboxOpenEmptyIconThinDuotone,
  },
  "sharp": {
    "light": MailboxOpenEmptyIconLightSharp,
    "regular": MailboxOpenEmptyIconRegularSharp,
    "solid": MailboxOpenEmptyIconSolidSharp,
    "thin": MailboxOpenEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": MailboxOpenEmptyIconLightSharpDuotone,
    "regular": MailboxOpenEmptyIconRegularSharpDuotone,
    "solid": MailboxOpenEmptyIconSolidSharpDuotone,
    "thin": MailboxOpenEmptyIconThinSharpDuotone,
  },
};

export const MailboxOpenEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
