import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ParachuteBoxIconLight as ParachuteBoxIconLightClassic, ParachuteBoxIconRegular as ParachuteBoxIconRegularClassic, ParachuteBoxIconSolid as ParachuteBoxIconSolidClassic, ParachuteBoxIconThin as ParachuteBoxIconThinClassic } from "../static/classic/p.js";
import { ParachuteBoxIconDefault as ParachuteBoxIconDefaultDuotone, ParachuteBoxIconLight as ParachuteBoxIconLightDuotone, ParachuteBoxIconRegular as ParachuteBoxIconRegularDuotone, ParachuteBoxIconThin as ParachuteBoxIconThinDuotone } from "../static/duotone/p.js";
import { ParachuteBoxIconLight as ParachuteBoxIconLightSharp, ParachuteBoxIconRegular as ParachuteBoxIconRegularSharp, ParachuteBoxIconSolid as ParachuteBoxIconSolidSharp, ParachuteBoxIconThin as ParachuteBoxIconThinSharp } from "../static/sharp/p.js";
import { ParachuteBoxIconLight as ParachuteBoxIconLightSharpDuotone, ParachuteBoxIconRegular as ParachuteBoxIconRegularSharpDuotone, ParachuteBoxIconSolid as ParachuteBoxIconSolidSharpDuotone, ParachuteBoxIconThin as ParachuteBoxIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ParachuteBoxIconLightClassic,
    "regular": ParachuteBoxIconRegularClassic,
    "solid": ParachuteBoxIconSolidClassic,
    "thin": ParachuteBoxIconThinClassic,
  },
  "duotone": {
    "default": ParachuteBoxIconDefaultDuotone,
    "light": ParachuteBoxIconLightDuotone,
    "regular": ParachuteBoxIconRegularDuotone,
    "thin": ParachuteBoxIconThinDuotone,
  },
  "sharp": {
    "light": ParachuteBoxIconLightSharp,
    "regular": ParachuteBoxIconRegularSharp,
    "solid": ParachuteBoxIconSolidSharp,
    "thin": ParachuteBoxIconThinSharp,
  },
  "sharp-duotone": {
    "light": ParachuteBoxIconLightSharpDuotone,
    "regular": ParachuteBoxIconRegularSharpDuotone,
    "solid": ParachuteBoxIconSolidSharpDuotone,
    "thin": ParachuteBoxIconThinSharpDuotone,
  },
};

export const ParachuteBoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
