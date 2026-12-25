import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShoeIconLight as ShoeIconLightClassic, ShoeIconRegular as ShoeIconRegularClassic, ShoeIconSolid as ShoeIconSolidClassic, ShoeIconThin as ShoeIconThinClassic } from "../static/classic/s.js";
import { ShoeIconDefault as ShoeIconDefaultDuotone, ShoeIconLight as ShoeIconLightDuotone, ShoeIconRegular as ShoeIconRegularDuotone, ShoeIconThin as ShoeIconThinDuotone } from "../static/duotone/s.js";
import { ShoeIconLight as ShoeIconLightSharp, ShoeIconRegular as ShoeIconRegularSharp, ShoeIconSolid as ShoeIconSolidSharp, ShoeIconThin as ShoeIconThinSharp } from "../static/sharp/s.js";
import { ShoeIconLight as ShoeIconLightSharpDuotone, ShoeIconRegular as ShoeIconRegularSharpDuotone, ShoeIconSolid as ShoeIconSolidSharpDuotone, ShoeIconThin as ShoeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShoeIconLightClassic,
    "regular": ShoeIconRegularClassic,
    "solid": ShoeIconSolidClassic,
    "thin": ShoeIconThinClassic,
  },
  "duotone": {
    "default": ShoeIconDefaultDuotone,
    "light": ShoeIconLightDuotone,
    "regular": ShoeIconRegularDuotone,
    "thin": ShoeIconThinDuotone,
  },
  "sharp": {
    "light": ShoeIconLightSharp,
    "regular": ShoeIconRegularSharp,
    "solid": ShoeIconSolidSharp,
    "thin": ShoeIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShoeIconLightSharpDuotone,
    "regular": ShoeIconRegularSharpDuotone,
    "solid": ShoeIconSolidSharpDuotone,
    "thin": ShoeIconThinSharpDuotone,
  },
};

export const ShoeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
