import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MaskVentilatorIconLight as MaskVentilatorIconLightClassic, MaskVentilatorIconRegular as MaskVentilatorIconRegularClassic, MaskVentilatorIconSolid as MaskVentilatorIconSolidClassic, MaskVentilatorIconThin as MaskVentilatorIconThinClassic } from "../static/classic/m.js";
import { MaskVentilatorIconDefault as MaskVentilatorIconDefaultDuotone, MaskVentilatorIconLight as MaskVentilatorIconLightDuotone, MaskVentilatorIconRegular as MaskVentilatorIconRegularDuotone, MaskVentilatorIconThin as MaskVentilatorIconThinDuotone } from "../static/duotone/m.js";
import { MaskVentilatorIconLight as MaskVentilatorIconLightSharp, MaskVentilatorIconRegular as MaskVentilatorIconRegularSharp, MaskVentilatorIconSolid as MaskVentilatorIconSolidSharp, MaskVentilatorIconThin as MaskVentilatorIconThinSharp } from "../static/sharp/m.js";
import { MaskVentilatorIconLight as MaskVentilatorIconLightSharpDuotone, MaskVentilatorIconRegular as MaskVentilatorIconRegularSharpDuotone, MaskVentilatorIconSolid as MaskVentilatorIconSolidSharpDuotone, MaskVentilatorIconThin as MaskVentilatorIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MaskVentilatorIconLightClassic,
    "regular": MaskVentilatorIconRegularClassic,
    "solid": MaskVentilatorIconSolidClassic,
    "thin": MaskVentilatorIconThinClassic,
  },
  "duotone": {
    "default": MaskVentilatorIconDefaultDuotone,
    "light": MaskVentilatorIconLightDuotone,
    "regular": MaskVentilatorIconRegularDuotone,
    "thin": MaskVentilatorIconThinDuotone,
  },
  "sharp": {
    "light": MaskVentilatorIconLightSharp,
    "regular": MaskVentilatorIconRegularSharp,
    "solid": MaskVentilatorIconSolidSharp,
    "thin": MaskVentilatorIconThinSharp,
  },
  "sharp-duotone": {
    "light": MaskVentilatorIconLightSharpDuotone,
    "regular": MaskVentilatorIconRegularSharpDuotone,
    "solid": MaskVentilatorIconSolidSharpDuotone,
    "thin": MaskVentilatorIconThinSharpDuotone,
  },
};

export const MaskVentilatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
