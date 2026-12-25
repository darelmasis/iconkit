import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MailReplyIconLight as MailReplyIconLightClassic, MailReplyIconRegular as MailReplyIconRegularClassic, MailReplyIconSolid as MailReplyIconSolidClassic, MailReplyIconThin as MailReplyIconThinClassic } from "../static/classic/m.js";
import { MailReplyIconDefault as MailReplyIconDefaultDuotone, MailReplyIconLight as MailReplyIconLightDuotone, MailReplyIconRegular as MailReplyIconRegularDuotone, MailReplyIconThin as MailReplyIconThinDuotone } from "../static/duotone/m.js";
import { MailReplyIconLight as MailReplyIconLightSharp, MailReplyIconRegular as MailReplyIconRegularSharp, MailReplyIconSolid as MailReplyIconSolidSharp, MailReplyIconThin as MailReplyIconThinSharp } from "../static/sharp/m.js";
import { MailReplyIconLight as MailReplyIconLightSharpDuotone, MailReplyIconRegular as MailReplyIconRegularSharpDuotone, MailReplyIconSolid as MailReplyIconSolidSharpDuotone, MailReplyIconThin as MailReplyIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MailReplyIconLightClassic,
    "regular": MailReplyIconRegularClassic,
    "solid": MailReplyIconSolidClassic,
    "thin": MailReplyIconThinClassic,
  },
  "duotone": {
    "default": MailReplyIconDefaultDuotone,
    "light": MailReplyIconLightDuotone,
    "regular": MailReplyIconRegularDuotone,
    "thin": MailReplyIconThinDuotone,
  },
  "sharp": {
    "light": MailReplyIconLightSharp,
    "regular": MailReplyIconRegularSharp,
    "solid": MailReplyIconSolidSharp,
    "thin": MailReplyIconThinSharp,
  },
  "sharp-duotone": {
    "light": MailReplyIconLightSharpDuotone,
    "regular": MailReplyIconRegularSharpDuotone,
    "solid": MailReplyIconSolidSharpDuotone,
    "thin": MailReplyIconThinSharpDuotone,
  },
};

export const MailReplyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
