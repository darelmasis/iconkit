import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PieIconLight as PieIconLightClassic, PieIconRegular as PieIconRegularClassic, PieIconSolid as PieIconSolidClassic, PieIconThin as PieIconThinClassic } from "../static/classic/p.js";
import { PieIconDefault as PieIconDefaultDuotone, PieIconLight as PieIconLightDuotone, PieIconRegular as PieIconRegularDuotone, PieIconThin as PieIconThinDuotone } from "../static/duotone/p.js";
import { PieIconLight as PieIconLightSharp, PieIconRegular as PieIconRegularSharp, PieIconSolid as PieIconSolidSharp, PieIconThin as PieIconThinSharp } from "../static/sharp/p.js";
import { PieIconLight as PieIconLightSharpDuotone, PieIconRegular as PieIconRegularSharpDuotone, PieIconSolid as PieIconSolidSharpDuotone, PieIconThin as PieIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PieIconLightClassic,
    "regular": PieIconRegularClassic,
    "solid": PieIconSolidClassic,
    "thin": PieIconThinClassic,
  },
  "duotone": {
    "default": PieIconDefaultDuotone,
    "light": PieIconLightDuotone,
    "regular": PieIconRegularDuotone,
    "thin": PieIconThinDuotone,
  },
  "sharp": {
    "light": PieIconLightSharp,
    "regular": PieIconRegularSharp,
    "solid": PieIconSolidSharp,
    "thin": PieIconThinSharp,
  },
  "sharp-duotone": {
    "light": PieIconLightSharpDuotone,
    "regular": PieIconRegularSharpDuotone,
    "solid": PieIconSolidSharpDuotone,
    "thin": PieIconThinSharpDuotone,
  },
};

export const PieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
