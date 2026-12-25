import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MailForwardIconRegular as MailForwardIconRegularChisel } from "../static/chisel/m.js";
import { MailForwardIconLight as MailForwardIconLightClassic, MailForwardIconRegular as MailForwardIconRegularClassic, MailForwardIconSolid as MailForwardIconSolidClassic, MailForwardIconThin as MailForwardIconThinClassic } from "../static/classic/m.js";
import { MailForwardIconDefault as MailForwardIconDefaultDuotone, MailForwardIconLight as MailForwardIconLightDuotone, MailForwardIconRegular as MailForwardIconRegularDuotone, MailForwardIconThin as MailForwardIconThinDuotone } from "../static/duotone/m.js";
import { MailForwardIconThin as MailForwardIconThinGraphite } from "../static/graphite/m.js";
import { MailForwardIconLight as MailForwardIconLightSharp, MailForwardIconRegular as MailForwardIconRegularSharp, MailForwardIconSolid as MailForwardIconSolidSharp, MailForwardIconThin as MailForwardIconThinSharp } from "../static/sharp/m.js";
import { MailForwardIconLight as MailForwardIconLightSharpDuotone, MailForwardIconRegular as MailForwardIconRegularSharpDuotone, MailForwardIconSolid as MailForwardIconSolidSharpDuotone, MailForwardIconThin as MailForwardIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MailForwardIconRegularChisel,
  },
  "classic": {
    "light": MailForwardIconLightClassic,
    "regular": MailForwardIconRegularClassic,
    "solid": MailForwardIconSolidClassic,
    "thin": MailForwardIconThinClassic,
  },
  "duotone": {
    "default": MailForwardIconDefaultDuotone,
    "light": MailForwardIconLightDuotone,
    "regular": MailForwardIconRegularDuotone,
    "thin": MailForwardIconThinDuotone,
  },
  "graphite": {
    "thin": MailForwardIconThinGraphite,
  },
  "sharp": {
    "light": MailForwardIconLightSharp,
    "regular": MailForwardIconRegularSharp,
    "solid": MailForwardIconSolidSharp,
    "thin": MailForwardIconThinSharp,
  },
  "sharp-duotone": {
    "light": MailForwardIconLightSharpDuotone,
    "regular": MailForwardIconRegularSharpDuotone,
    "solid": MailForwardIconSolidSharpDuotone,
    "thin": MailForwardIconThinSharpDuotone,
  },
};

export const MailForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
