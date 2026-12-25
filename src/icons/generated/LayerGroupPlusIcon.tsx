import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LayerGroupPlusIconLight as LayerGroupPlusIconLightClassic, LayerGroupPlusIconRegular as LayerGroupPlusIconRegularClassic, LayerGroupPlusIconSolid as LayerGroupPlusIconSolidClassic, LayerGroupPlusIconThin as LayerGroupPlusIconThinClassic } from "../static/classic/l.js";
import { LayerGroupPlusIconDefault as LayerGroupPlusIconDefaultDuotone, LayerGroupPlusIconLight as LayerGroupPlusIconLightDuotone, LayerGroupPlusIconRegular as LayerGroupPlusIconRegularDuotone, LayerGroupPlusIconThin as LayerGroupPlusIconThinDuotone } from "../static/duotone/l.js";
import { LayerGroupPlusIconLight as LayerGroupPlusIconLightSharp, LayerGroupPlusIconRegular as LayerGroupPlusIconRegularSharp, LayerGroupPlusIconSolid as LayerGroupPlusIconSolidSharp, LayerGroupPlusIconThin as LayerGroupPlusIconThinSharp } from "../static/sharp/l.js";
import { LayerGroupPlusIconLight as LayerGroupPlusIconLightSharpDuotone, LayerGroupPlusIconRegular as LayerGroupPlusIconRegularSharpDuotone, LayerGroupPlusIconSolid as LayerGroupPlusIconSolidSharpDuotone, LayerGroupPlusIconThin as LayerGroupPlusIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LayerGroupPlusIconLightClassic,
    "regular": LayerGroupPlusIconRegularClassic,
    "solid": LayerGroupPlusIconSolidClassic,
    "thin": LayerGroupPlusIconThinClassic,
  },
  "duotone": {
    "default": LayerGroupPlusIconDefaultDuotone,
    "light": LayerGroupPlusIconLightDuotone,
    "regular": LayerGroupPlusIconRegularDuotone,
    "thin": LayerGroupPlusIconThinDuotone,
  },
  "sharp": {
    "light": LayerGroupPlusIconLightSharp,
    "regular": LayerGroupPlusIconRegularSharp,
    "solid": LayerGroupPlusIconSolidSharp,
    "thin": LayerGroupPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": LayerGroupPlusIconLightSharpDuotone,
    "regular": LayerGroupPlusIconRegularSharpDuotone,
    "solid": LayerGroupPlusIconSolidSharpDuotone,
    "thin": LayerGroupPlusIconThinSharpDuotone,
  },
};

export const LayerGroupPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
