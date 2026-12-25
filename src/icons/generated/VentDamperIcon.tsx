import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VentDamperIconLight as VentDamperIconLightClassic, VentDamperIconRegular as VentDamperIconRegularClassic, VentDamperIconSolid as VentDamperIconSolidClassic, VentDamperIconThin as VentDamperIconThinClassic } from "../static/classic/v.js";
import { VentDamperIconDefault as VentDamperIconDefaultDuotone, VentDamperIconLight as VentDamperIconLightDuotone, VentDamperIconRegular as VentDamperIconRegularDuotone, VentDamperIconThin as VentDamperIconThinDuotone } from "../static/duotone/v.js";
import { VentDamperIconLight as VentDamperIconLightSharp, VentDamperIconRegular as VentDamperIconRegularSharp, VentDamperIconSolid as VentDamperIconSolidSharp, VentDamperIconThin as VentDamperIconThinSharp } from "../static/sharp/v.js";
import { VentDamperIconLight as VentDamperIconLightSharpDuotone, VentDamperIconRegular as VentDamperIconRegularSharpDuotone, VentDamperIconSolid as VentDamperIconSolidSharpDuotone, VentDamperIconThin as VentDamperIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VentDamperIconLightClassic,
    "regular": VentDamperIconRegularClassic,
    "solid": VentDamperIconSolidClassic,
    "thin": VentDamperIconThinClassic,
  },
  "duotone": {
    "default": VentDamperIconDefaultDuotone,
    "light": VentDamperIconLightDuotone,
    "regular": VentDamperIconRegularDuotone,
    "thin": VentDamperIconThinDuotone,
  },
  "sharp": {
    "light": VentDamperIconLightSharp,
    "regular": VentDamperIconRegularSharp,
    "solid": VentDamperIconSolidSharp,
    "thin": VentDamperIconThinSharp,
  },
  "sharp-duotone": {
    "light": VentDamperIconLightSharpDuotone,
    "regular": VentDamperIconRegularSharpDuotone,
    "solid": VentDamperIconSolidSharpDuotone,
    "thin": VentDamperIconThinSharpDuotone,
  },
};

export const VentDamperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
