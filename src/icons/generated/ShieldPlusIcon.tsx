import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldPlusIconLight as ShieldPlusIconLightClassic, ShieldPlusIconRegular as ShieldPlusIconRegularClassic, ShieldPlusIconSolid as ShieldPlusIconSolidClassic, ShieldPlusIconThin as ShieldPlusIconThinClassic } from "../static/classic/s.js";
import { ShieldPlusIconDefault as ShieldPlusIconDefaultDuotone, ShieldPlusIconLight as ShieldPlusIconLightDuotone, ShieldPlusIconRegular as ShieldPlusIconRegularDuotone, ShieldPlusIconThin as ShieldPlusIconThinDuotone } from "../static/duotone/s.js";
import { ShieldPlusIconLight as ShieldPlusIconLightSharp, ShieldPlusIconRegular as ShieldPlusIconRegularSharp, ShieldPlusIconSolid as ShieldPlusIconSolidSharp, ShieldPlusIconThin as ShieldPlusIconThinSharp } from "../static/sharp/s.js";
import { ShieldPlusIconLight as ShieldPlusIconLightSharpDuotone, ShieldPlusIconRegular as ShieldPlusIconRegularSharpDuotone, ShieldPlusIconSolid as ShieldPlusIconSolidSharpDuotone, ShieldPlusIconThin as ShieldPlusIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldPlusIconLightClassic,
    "regular": ShieldPlusIconRegularClassic,
    "solid": ShieldPlusIconSolidClassic,
    "thin": ShieldPlusIconThinClassic,
  },
  "duotone": {
    "default": ShieldPlusIconDefaultDuotone,
    "light": ShieldPlusIconLightDuotone,
    "regular": ShieldPlusIconRegularDuotone,
    "thin": ShieldPlusIconThinDuotone,
  },
  "sharp": {
    "light": ShieldPlusIconLightSharp,
    "regular": ShieldPlusIconRegularSharp,
    "solid": ShieldPlusIconSolidSharp,
    "thin": ShieldPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldPlusIconLightSharpDuotone,
    "regular": ShieldPlusIconRegularSharpDuotone,
    "solid": ShieldPlusIconSolidSharpDuotone,
    "thin": ShieldPlusIconThinSharpDuotone,
  },
};

export const ShieldPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
