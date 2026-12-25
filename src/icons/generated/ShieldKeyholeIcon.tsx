import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldKeyholeIconLight as ShieldKeyholeIconLightClassic, ShieldKeyholeIconRegular as ShieldKeyholeIconRegularClassic, ShieldKeyholeIconSolid as ShieldKeyholeIconSolidClassic, ShieldKeyholeIconThin as ShieldKeyholeIconThinClassic } from "../static/classic/s.js";
import { ShieldKeyholeIconDefault as ShieldKeyholeIconDefaultDuotone, ShieldKeyholeIconLight as ShieldKeyholeIconLightDuotone, ShieldKeyholeIconRegular as ShieldKeyholeIconRegularDuotone, ShieldKeyholeIconThin as ShieldKeyholeIconThinDuotone } from "../static/duotone/s.js";
import { ShieldKeyholeIconLight as ShieldKeyholeIconLightSharp, ShieldKeyholeIconRegular as ShieldKeyholeIconRegularSharp, ShieldKeyholeIconSolid as ShieldKeyholeIconSolidSharp, ShieldKeyholeIconThin as ShieldKeyholeIconThinSharp } from "../static/sharp/s.js";
import { ShieldKeyholeIconLight as ShieldKeyholeIconLightSharpDuotone, ShieldKeyholeIconRegular as ShieldKeyholeIconRegularSharpDuotone, ShieldKeyholeIconSolid as ShieldKeyholeIconSolidSharpDuotone, ShieldKeyholeIconThin as ShieldKeyholeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShieldKeyholeIconLightClassic,
    "regular": ShieldKeyholeIconRegularClassic,
    "solid": ShieldKeyholeIconSolidClassic,
    "thin": ShieldKeyholeIconThinClassic,
  },
  "duotone": {
    "default": ShieldKeyholeIconDefaultDuotone,
    "light": ShieldKeyholeIconLightDuotone,
    "regular": ShieldKeyholeIconRegularDuotone,
    "thin": ShieldKeyholeIconThinDuotone,
  },
  "sharp": {
    "light": ShieldKeyholeIconLightSharp,
    "regular": ShieldKeyholeIconRegularSharp,
    "solid": ShieldKeyholeIconSolidSharp,
    "thin": ShieldKeyholeIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldKeyholeIconLightSharpDuotone,
    "regular": ShieldKeyholeIconRegularSharpDuotone,
    "solid": ShieldKeyholeIconSolidSharpDuotone,
    "thin": ShieldKeyholeIconThinSharpDuotone,
  },
};

export const ShieldKeyholeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
