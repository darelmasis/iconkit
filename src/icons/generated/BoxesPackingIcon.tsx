import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxesPackingIconLight as BoxesPackingIconLightClassic, BoxesPackingIconRegular as BoxesPackingIconRegularClassic, BoxesPackingIconSolid as BoxesPackingIconSolidClassic, BoxesPackingIconThin as BoxesPackingIconThinClassic } from "../static/classic/b.js";
import { BoxesPackingIconDefault as BoxesPackingIconDefaultDuotone, BoxesPackingIconLight as BoxesPackingIconLightDuotone, BoxesPackingIconRegular as BoxesPackingIconRegularDuotone, BoxesPackingIconThin as BoxesPackingIconThinDuotone } from "../static/duotone/b.js";
import { BoxesPackingIconLight as BoxesPackingIconLightSharp, BoxesPackingIconRegular as BoxesPackingIconRegularSharp, BoxesPackingIconSolid as BoxesPackingIconSolidSharp, BoxesPackingIconThin as BoxesPackingIconThinSharp } from "../static/sharp/b.js";
import { BoxesPackingIconLight as BoxesPackingIconLightSharpDuotone, BoxesPackingIconRegular as BoxesPackingIconRegularSharpDuotone, BoxesPackingIconSolid as BoxesPackingIconSolidSharpDuotone, BoxesPackingIconThin as BoxesPackingIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxesPackingIconLightClassic,
    "regular": BoxesPackingIconRegularClassic,
    "solid": BoxesPackingIconSolidClassic,
    "thin": BoxesPackingIconThinClassic,
  },
  "duotone": {
    "default": BoxesPackingIconDefaultDuotone,
    "light": BoxesPackingIconLightDuotone,
    "regular": BoxesPackingIconRegularDuotone,
    "thin": BoxesPackingIconThinDuotone,
  },
  "sharp": {
    "light": BoxesPackingIconLightSharp,
    "regular": BoxesPackingIconRegularSharp,
    "solid": BoxesPackingIconSolidSharp,
    "thin": BoxesPackingIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxesPackingIconLightSharpDuotone,
    "regular": BoxesPackingIconRegularSharpDuotone,
    "solid": BoxesPackingIconSolidSharpDuotone,
    "thin": BoxesPackingIconThinSharpDuotone,
  },
};

export const BoxesPackingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
