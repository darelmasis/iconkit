import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GrateIconLight as GrateIconLightClassic, GrateIconRegular as GrateIconRegularClassic, GrateIconSolid as GrateIconSolidClassic, GrateIconThin as GrateIconThinClassic } from "../static/classic/g.js";
import { GrateIconDefault as GrateIconDefaultDuotone, GrateIconLight as GrateIconLightDuotone, GrateIconRegular as GrateIconRegularDuotone, GrateIconThin as GrateIconThinDuotone } from "../static/duotone/g.js";
import { GrateIconLight as GrateIconLightSharp, GrateIconRegular as GrateIconRegularSharp, GrateIconSolid as GrateIconSolidSharp, GrateIconThin as GrateIconThinSharp } from "../static/sharp/g.js";
import { GrateIconLight as GrateIconLightSharpDuotone, GrateIconRegular as GrateIconRegularSharpDuotone, GrateIconSolid as GrateIconSolidSharpDuotone, GrateIconThin as GrateIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GrateIconLightClassic,
    "regular": GrateIconRegularClassic,
    "solid": GrateIconSolidClassic,
    "thin": GrateIconThinClassic,
  },
  "duotone": {
    "default": GrateIconDefaultDuotone,
    "light": GrateIconLightDuotone,
    "regular": GrateIconRegularDuotone,
    "thin": GrateIconThinDuotone,
  },
  "sharp": {
    "light": GrateIconLightSharp,
    "regular": GrateIconRegularSharp,
    "solid": GrateIconSolidSharp,
    "thin": GrateIconThinSharp,
  },
  "sharp-duotone": {
    "light": GrateIconLightSharpDuotone,
    "regular": GrateIconRegularSharpDuotone,
    "solid": GrateIconSolidSharpDuotone,
    "thin": GrateIconThinSharpDuotone,
  },
};

export const GrateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
