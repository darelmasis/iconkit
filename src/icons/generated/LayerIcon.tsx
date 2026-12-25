import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LayerIconLight as LayerIconLightClassic, LayerIconRegular as LayerIconRegularClassic, LayerIconSolid as LayerIconSolidClassic, LayerIconThin as LayerIconThinClassic } from "../static/classic/l.js";
import { LayerIconDefault as LayerIconDefaultDuotone, LayerIconLight as LayerIconLightDuotone, LayerIconRegular as LayerIconRegularDuotone, LayerIconThin as LayerIconThinDuotone } from "../static/duotone/l.js";
import { LayerIconLight as LayerIconLightSharp, LayerIconRegular as LayerIconRegularSharp, LayerIconSolid as LayerIconSolidSharp, LayerIconThin as LayerIconThinSharp } from "../static/sharp/l.js";
import { LayerIconLight as LayerIconLightSharpDuotone, LayerIconRegular as LayerIconRegularSharpDuotone, LayerIconSolid as LayerIconSolidSharpDuotone, LayerIconThin as LayerIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LayerIconLightClassic,
    "regular": LayerIconRegularClassic,
    "solid": LayerIconSolidClassic,
    "thin": LayerIconThinClassic,
  },
  "duotone": {
    "default": LayerIconDefaultDuotone,
    "light": LayerIconLightDuotone,
    "regular": LayerIconRegularDuotone,
    "thin": LayerIconThinDuotone,
  },
  "sharp": {
    "light": LayerIconLightSharp,
    "regular": LayerIconRegularSharp,
    "solid": LayerIconSolidSharp,
    "thin": LayerIconThinSharp,
  },
  "sharp-duotone": {
    "light": LayerIconLightSharpDuotone,
    "regular": LayerIconRegularSharpDuotone,
    "solid": LayerIconSolidSharpDuotone,
    "thin": LayerIconThinSharpDuotone,
  },
};

export const LayerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
