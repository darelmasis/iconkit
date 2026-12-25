import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LayerGroupMinusIconLight as LayerGroupMinusIconLightClassic, LayerGroupMinusIconRegular as LayerGroupMinusIconRegularClassic, LayerGroupMinusIconSolid as LayerGroupMinusIconSolidClassic, LayerGroupMinusIconThin as LayerGroupMinusIconThinClassic } from "../static/classic/l.js";
import { LayerGroupMinusIconDefault as LayerGroupMinusIconDefaultDuotone, LayerGroupMinusIconLight as LayerGroupMinusIconLightDuotone, LayerGroupMinusIconRegular as LayerGroupMinusIconRegularDuotone, LayerGroupMinusIconThin as LayerGroupMinusIconThinDuotone } from "../static/duotone/l.js";
import { LayerGroupMinusIconLight as LayerGroupMinusIconLightSharp, LayerGroupMinusIconRegular as LayerGroupMinusIconRegularSharp, LayerGroupMinusIconSolid as LayerGroupMinusIconSolidSharp, LayerGroupMinusIconThin as LayerGroupMinusIconThinSharp } from "../static/sharp/l.js";
import { LayerGroupMinusIconLight as LayerGroupMinusIconLightSharpDuotone, LayerGroupMinusIconRegular as LayerGroupMinusIconRegularSharpDuotone, LayerGroupMinusIconSolid as LayerGroupMinusIconSolidSharpDuotone, LayerGroupMinusIconThin as LayerGroupMinusIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LayerGroupMinusIconLightClassic,
    "regular": LayerGroupMinusIconRegularClassic,
    "solid": LayerGroupMinusIconSolidClassic,
    "thin": LayerGroupMinusIconThinClassic,
  },
  "duotone": {
    "default": LayerGroupMinusIconDefaultDuotone,
    "light": LayerGroupMinusIconLightDuotone,
    "regular": LayerGroupMinusIconRegularDuotone,
    "thin": LayerGroupMinusIconThinDuotone,
  },
  "sharp": {
    "light": LayerGroupMinusIconLightSharp,
    "regular": LayerGroupMinusIconRegularSharp,
    "solid": LayerGroupMinusIconSolidSharp,
    "thin": LayerGroupMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": LayerGroupMinusIconLightSharpDuotone,
    "regular": LayerGroupMinusIconRegularSharpDuotone,
    "solid": LayerGroupMinusIconSolidSharpDuotone,
    "thin": LayerGroupMinusIconThinSharpDuotone,
  },
};

export const LayerGroupMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
