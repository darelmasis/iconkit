import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MercuryIconLight as MercuryIconLightClassic, MercuryIconRegular as MercuryIconRegularClassic, MercuryIconSolid as MercuryIconSolidClassic, MercuryIconThin as MercuryIconThinClassic } from "../static/classic/m.js";
import { MercuryIconDefault as MercuryIconDefaultDuotone, MercuryIconLight as MercuryIconLightDuotone, MercuryIconRegular as MercuryIconRegularDuotone, MercuryIconThin as MercuryIconThinDuotone } from "../static/duotone/m.js";
import { MercuryIconLight as MercuryIconLightSharp, MercuryIconRegular as MercuryIconRegularSharp, MercuryIconSolid as MercuryIconSolidSharp, MercuryIconThin as MercuryIconThinSharp } from "../static/sharp/m.js";
import { MercuryIconLight as MercuryIconLightSharpDuotone, MercuryIconRegular as MercuryIconRegularSharpDuotone, MercuryIconSolid as MercuryIconSolidSharpDuotone, MercuryIconThin as MercuryIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MercuryIconLightClassic,
    "regular": MercuryIconRegularClassic,
    "solid": MercuryIconSolidClassic,
    "thin": MercuryIconThinClassic,
  },
  "duotone": {
    "default": MercuryIconDefaultDuotone,
    "light": MercuryIconLightDuotone,
    "regular": MercuryIconRegularDuotone,
    "thin": MercuryIconThinDuotone,
  },
  "sharp": {
    "light": MercuryIconLightSharp,
    "regular": MercuryIconRegularSharp,
    "solid": MercuryIconSolidSharp,
    "thin": MercuryIconThinSharp,
  },
  "sharp-duotone": {
    "light": MercuryIconLightSharpDuotone,
    "regular": MercuryIconRegularSharpDuotone,
    "solid": MercuryIconSolidSharpDuotone,
    "thin": MercuryIconThinSharpDuotone,
  },
};

export const MercuryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
