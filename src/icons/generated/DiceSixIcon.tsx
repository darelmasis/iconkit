import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceSixIconLight as DiceSixIconLightClassic, DiceSixIconRegular as DiceSixIconRegularClassic, DiceSixIconSolid as DiceSixIconSolidClassic, DiceSixIconThin as DiceSixIconThinClassic } from "../static/classic/d.js";
import { DiceSixIconDefault as DiceSixIconDefaultDuotone, DiceSixIconLight as DiceSixIconLightDuotone, DiceSixIconRegular as DiceSixIconRegularDuotone, DiceSixIconThin as DiceSixIconThinDuotone } from "../static/duotone/d.js";
import { DiceSixIconLight as DiceSixIconLightSharp, DiceSixIconRegular as DiceSixIconRegularSharp, DiceSixIconSolid as DiceSixIconSolidSharp, DiceSixIconThin as DiceSixIconThinSharp } from "../static/sharp/d.js";
import { DiceSixIconLight as DiceSixIconLightSharpDuotone, DiceSixIconRegular as DiceSixIconRegularSharpDuotone, DiceSixIconSolid as DiceSixIconSolidSharpDuotone, DiceSixIconThin as DiceSixIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceSixIconLightClassic,
    "regular": DiceSixIconRegularClassic,
    "solid": DiceSixIconSolidClassic,
    "thin": DiceSixIconThinClassic,
  },
  "duotone": {
    "default": DiceSixIconDefaultDuotone,
    "light": DiceSixIconLightDuotone,
    "regular": DiceSixIconRegularDuotone,
    "thin": DiceSixIconThinDuotone,
  },
  "sharp": {
    "light": DiceSixIconLightSharp,
    "regular": DiceSixIconRegularSharp,
    "solid": DiceSixIconSolidSharp,
    "thin": DiceSixIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceSixIconLightSharpDuotone,
    "regular": DiceSixIconRegularSharpDuotone,
    "solid": DiceSixIconSolidSharpDuotone,
    "thin": DiceSixIconThinSharpDuotone,
  },
};

export const DiceSixIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
