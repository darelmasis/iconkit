import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DiceFourIconLight as DiceFourIconLightClassic, DiceFourIconRegular as DiceFourIconRegularClassic, DiceFourIconSolid as DiceFourIconSolidClassic, DiceFourIconThin as DiceFourIconThinClassic } from "../static/classic/d.js";
import { DiceFourIconDefault as DiceFourIconDefaultDuotone, DiceFourIconLight as DiceFourIconLightDuotone, DiceFourIconRegular as DiceFourIconRegularDuotone, DiceFourIconThin as DiceFourIconThinDuotone } from "../static/duotone/d.js";
import { DiceFourIconLight as DiceFourIconLightSharp, DiceFourIconRegular as DiceFourIconRegularSharp, DiceFourIconSolid as DiceFourIconSolidSharp, DiceFourIconThin as DiceFourIconThinSharp } from "../static/sharp/d.js";
import { DiceFourIconLight as DiceFourIconLightSharpDuotone, DiceFourIconRegular as DiceFourIconRegularSharpDuotone, DiceFourIconSolid as DiceFourIconSolidSharpDuotone, DiceFourIconThin as DiceFourIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DiceFourIconLightClassic,
    "regular": DiceFourIconRegularClassic,
    "solid": DiceFourIconSolidClassic,
    "thin": DiceFourIconThinClassic,
  },
  "duotone": {
    "default": DiceFourIconDefaultDuotone,
    "light": DiceFourIconLightDuotone,
    "regular": DiceFourIconRegularDuotone,
    "thin": DiceFourIconThinDuotone,
  },
  "sharp": {
    "light": DiceFourIconLightSharp,
    "regular": DiceFourIconRegularSharp,
    "solid": DiceFourIconSolidSharp,
    "thin": DiceFourIconThinSharp,
  },
  "sharp-duotone": {
    "light": DiceFourIconLightSharpDuotone,
    "regular": DiceFourIconRegularSharpDuotone,
    "solid": DiceFourIconSolidSharpDuotone,
    "thin": DiceFourIconThinSharpDuotone,
  },
};

export const DiceFourIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
