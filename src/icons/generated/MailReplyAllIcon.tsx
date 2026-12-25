import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MailReplyAllIconLight as MailReplyAllIconLightClassic, MailReplyAllIconRegular as MailReplyAllIconRegularClassic, MailReplyAllIconSolid as MailReplyAllIconSolidClassic, MailReplyAllIconThin as MailReplyAllIconThinClassic } from "../static/classic/m.js";
import { MailReplyAllIconDefault as MailReplyAllIconDefaultDuotone, MailReplyAllIconLight as MailReplyAllIconLightDuotone, MailReplyAllIconRegular as MailReplyAllIconRegularDuotone, MailReplyAllIconThin as MailReplyAllIconThinDuotone } from "../static/duotone/m.js";
import { MailReplyAllIconLight as MailReplyAllIconLightSharp, MailReplyAllIconRegular as MailReplyAllIconRegularSharp, MailReplyAllIconSolid as MailReplyAllIconSolidSharp, MailReplyAllIconThin as MailReplyAllIconThinSharp } from "../static/sharp/m.js";
import { MailReplyAllIconLight as MailReplyAllIconLightSharpDuotone, MailReplyAllIconRegular as MailReplyAllIconRegularSharpDuotone, MailReplyAllIconSolid as MailReplyAllIconSolidSharpDuotone, MailReplyAllIconThin as MailReplyAllIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MailReplyAllIconLightClassic,
    "regular": MailReplyAllIconRegularClassic,
    "solid": MailReplyAllIconSolidClassic,
    "thin": MailReplyAllIconThinClassic,
  },
  "duotone": {
    "default": MailReplyAllIconDefaultDuotone,
    "light": MailReplyAllIconLightDuotone,
    "regular": MailReplyAllIconRegularDuotone,
    "thin": MailReplyAllIconThinDuotone,
  },
  "sharp": {
    "light": MailReplyAllIconLightSharp,
    "regular": MailReplyAllIconRegularSharp,
    "solid": MailReplyAllIconSolidSharp,
    "thin": MailReplyAllIconThinSharp,
  },
  "sharp-duotone": {
    "light": MailReplyAllIconLightSharpDuotone,
    "regular": MailReplyAllIconRegularSharpDuotone,
    "solid": MailReplyAllIconSolidSharpDuotone,
    "thin": MailReplyAllIconThinSharpDuotone,
  },
};

export const MailReplyAllIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
