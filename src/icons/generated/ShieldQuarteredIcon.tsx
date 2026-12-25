import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldQuarteredIconLight as ShieldQuarteredIconLightClassic, ShieldQuarteredIconRegular as ShieldQuarteredIconRegularClassic, ShieldQuarteredIconSolid as ShieldQuarteredIconSolidClassic, ShieldQuarteredIconThin as ShieldQuarteredIconThinClassic } from "../static/classic/s.js";
import { ShieldQuarteredIconDefault as ShieldQuarteredIconDefaultDuotone, ShieldQuarteredIconLight as ShieldQuarteredIconLightDuotone, ShieldQuarteredIconRegular as ShieldQuarteredIconRegularDuotone, ShieldQuarteredIconThin as ShieldQuarteredIconThinDuotone } from "../static/duotone/s.js";
import { ShieldQuarteredIconLight as ShieldQuarteredIconLightSharp, ShieldQuarteredIconRegular as ShieldQuarteredIconRegularSharp, ShieldQuarteredIconSolid as ShieldQuarteredIconSolidSharp, ShieldQuarteredIconThin as ShieldQuarteredIconThinSharp } from "../static/sharp/s.js";
import { ShieldQuarteredIconLight as ShieldQuarteredIconLightSharpDuotone, ShieldQuarteredIconRegular as ShieldQuarteredIconRegularSharpDuotone, ShieldQuarteredIconSolid as ShieldQuarteredIconSolidSharpDuotone, ShieldQuarteredIconThin as ShieldQuarteredIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldQuarteredIconLightClassic,
    "regular": ShieldQuarteredIconRegularClassic,
    "solid": ShieldQuarteredIconSolidClassic,
    "thin": ShieldQuarteredIconThinClassic,
  },
  "duotone": {
    "default": ShieldQuarteredIconDefaultDuotone,
    "light": ShieldQuarteredIconLightDuotone,
    "regular": ShieldQuarteredIconRegularDuotone,
    "thin": ShieldQuarteredIconThinDuotone,
  },
  "sharp": {
    "light": ShieldQuarteredIconLightSharp,
    "regular": ShieldQuarteredIconRegularSharp,
    "solid": ShieldQuarteredIconSolidSharp,
    "thin": ShieldQuarteredIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldQuarteredIconLightSharpDuotone,
    "regular": ShieldQuarteredIconRegularSharpDuotone,
    "solid": ShieldQuarteredIconSolidSharpDuotone,
    "thin": ShieldQuarteredIconThinSharpDuotone,
  },
};

export const ShieldQuarteredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
