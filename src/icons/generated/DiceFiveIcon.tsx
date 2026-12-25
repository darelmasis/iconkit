import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceFiveIconLight as DiceFiveIconLightClassic, DiceFiveIconRegular as DiceFiveIconRegularClassic, DiceFiveIconSolid as DiceFiveIconSolidClassic, DiceFiveIconThin as DiceFiveIconThinClassic } from "../static/classic/d.js";
import { DiceFiveIconDefault as DiceFiveIconDefaultDuotone, DiceFiveIconLight as DiceFiveIconLightDuotone, DiceFiveIconRegular as DiceFiveIconRegularDuotone, DiceFiveIconThin as DiceFiveIconThinDuotone } from "../static/duotone/d.js";
import { DiceFiveIconLight as DiceFiveIconLightSharp, DiceFiveIconRegular as DiceFiveIconRegularSharp, DiceFiveIconSolid as DiceFiveIconSolidSharp, DiceFiveIconThin as DiceFiveIconThinSharp } from "../static/sharp/d.js";
import { DiceFiveIconLight as DiceFiveIconLightSharpDuotone, DiceFiveIconRegular as DiceFiveIconRegularSharpDuotone, DiceFiveIconSolid as DiceFiveIconSolidSharpDuotone, DiceFiveIconThin as DiceFiveIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceFiveIconLightClassic,
    "regular": DiceFiveIconRegularClassic,
    "solid": DiceFiveIconSolidClassic,
    "thin": DiceFiveIconThinClassic,
  },
  "duotone": {
    "default": DiceFiveIconDefaultDuotone,
    "light": DiceFiveIconLightDuotone,
    "regular": DiceFiveIconRegularDuotone,
    "thin": DiceFiveIconThinDuotone,
  },
  "sharp": {
    "light": DiceFiveIconLightSharp,
    "regular": DiceFiveIconRegularSharp,
    "solid": DiceFiveIconSolidSharp,
    "thin": DiceFiveIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceFiveIconLightSharpDuotone,
    "regular": DiceFiveIconRegularSharpDuotone,
    "solid": DiceFiveIconSolidSharpDuotone,
    "thin": DiceFiveIconThinSharpDuotone,
  },
};

export const DiceFiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
