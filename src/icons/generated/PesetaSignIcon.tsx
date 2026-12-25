import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PesetaSignIconLight as PesetaSignIconLightClassic, PesetaSignIconRegular as PesetaSignIconRegularClassic, PesetaSignIconSolid as PesetaSignIconSolidClassic, PesetaSignIconThin as PesetaSignIconThinClassic } from "../static/classic/p.js";
import { PesetaSignIconDefault as PesetaSignIconDefaultDuotone, PesetaSignIconLight as PesetaSignIconLightDuotone, PesetaSignIconRegular as PesetaSignIconRegularDuotone, PesetaSignIconThin as PesetaSignIconThinDuotone } from "../static/duotone/p.js";
import { PesetaSignIconLight as PesetaSignIconLightSharp, PesetaSignIconRegular as PesetaSignIconRegularSharp, PesetaSignIconSolid as PesetaSignIconSolidSharp, PesetaSignIconThin as PesetaSignIconThinSharp } from "../static/sharp/p.js";
import { PesetaSignIconLight as PesetaSignIconLightSharpDuotone, PesetaSignIconRegular as PesetaSignIconRegularSharpDuotone, PesetaSignIconSolid as PesetaSignIconSolidSharpDuotone, PesetaSignIconThin as PesetaSignIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PesetaSignIconLightClassic,
    "regular": PesetaSignIconRegularClassic,
    "solid": PesetaSignIconSolidClassic,
    "thin": PesetaSignIconThinClassic,
  },
  "duotone": {
    "default": PesetaSignIconDefaultDuotone,
    "light": PesetaSignIconLightDuotone,
    "regular": PesetaSignIconRegularDuotone,
    "thin": PesetaSignIconThinDuotone,
  },
  "sharp": {
    "light": PesetaSignIconLightSharp,
    "regular": PesetaSignIconRegularSharp,
    "solid": PesetaSignIconSolidSharp,
    "thin": PesetaSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": PesetaSignIconLightSharpDuotone,
    "regular": PesetaSignIconRegularSharpDuotone,
    "solid": PesetaSignIconSolidSharpDuotone,
    "thin": PesetaSignIconThinSharpDuotone,
  },
};

export const PesetaSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
