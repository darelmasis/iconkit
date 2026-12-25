import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MortarPestleIconLight as MortarPestleIconLightClassic, MortarPestleIconRegular as MortarPestleIconRegularClassic, MortarPestleIconSolid as MortarPestleIconSolidClassic, MortarPestleIconThin as MortarPestleIconThinClassic } from "../static/classic/m.js";
import { MortarPestleIconDefault as MortarPestleIconDefaultDuotone, MortarPestleIconLight as MortarPestleIconLightDuotone, MortarPestleIconRegular as MortarPestleIconRegularDuotone, MortarPestleIconThin as MortarPestleIconThinDuotone } from "../static/duotone/m.js";
import { MortarPestleIconLight as MortarPestleIconLightSharp, MortarPestleIconRegular as MortarPestleIconRegularSharp, MortarPestleIconSolid as MortarPestleIconSolidSharp, MortarPestleIconThin as MortarPestleIconThinSharp } from "../static/sharp/m.js";
import { MortarPestleIconLight as MortarPestleIconLightSharpDuotone, MortarPestleIconRegular as MortarPestleIconRegularSharpDuotone, MortarPestleIconSolid as MortarPestleIconSolidSharpDuotone, MortarPestleIconThin as MortarPestleIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MortarPestleIconLightClassic,
    "regular": MortarPestleIconRegularClassic,
    "solid": MortarPestleIconSolidClassic,
    "thin": MortarPestleIconThinClassic,
  },
  "duotone": {
    "default": MortarPestleIconDefaultDuotone,
    "light": MortarPestleIconLightDuotone,
    "regular": MortarPestleIconRegularDuotone,
    "thin": MortarPestleIconThinDuotone,
  },
  "sharp": {
    "light": MortarPestleIconLightSharp,
    "regular": MortarPestleIconRegularSharp,
    "solid": MortarPestleIconSolidSharp,
    "thin": MortarPestleIconThinSharp,
  },
  "sharp-duotone": {
    "light": MortarPestleIconLightSharpDuotone,
    "regular": MortarPestleIconRegularSharpDuotone,
    "solid": MortarPestleIconSolidSharpDuotone,
    "thin": MortarPestleIconThinSharpDuotone,
  },
};

export const MortarPestleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
