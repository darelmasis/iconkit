import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GrillHotIconLight as GrillHotIconLightClassic, GrillHotIconRegular as GrillHotIconRegularClassic, GrillHotIconSolid as GrillHotIconSolidClassic, GrillHotIconThin as GrillHotIconThinClassic } from "../static/classic/g.js";
import { GrillHotIconDefault as GrillHotIconDefaultDuotone, GrillHotIconLight as GrillHotIconLightDuotone, GrillHotIconRegular as GrillHotIconRegularDuotone, GrillHotIconThin as GrillHotIconThinDuotone } from "../static/duotone/g.js";
import { GrillHotIconLight as GrillHotIconLightSharp, GrillHotIconRegular as GrillHotIconRegularSharp, GrillHotIconSolid as GrillHotIconSolidSharp, GrillHotIconThin as GrillHotIconThinSharp } from "../static/sharp/g.js";
import { GrillHotIconLight as GrillHotIconLightSharpDuotone, GrillHotIconRegular as GrillHotIconRegularSharpDuotone, GrillHotIconSolid as GrillHotIconSolidSharpDuotone, GrillHotIconThin as GrillHotIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GrillHotIconLightClassic,
    "regular": GrillHotIconRegularClassic,
    "solid": GrillHotIconSolidClassic,
    "thin": GrillHotIconThinClassic,
  },
  "duotone": {
    "default": GrillHotIconDefaultDuotone,
    "light": GrillHotIconLightDuotone,
    "regular": GrillHotIconRegularDuotone,
    "thin": GrillHotIconThinDuotone,
  },
  "sharp": {
    "light": GrillHotIconLightSharp,
    "regular": GrillHotIconRegularSharp,
    "solid": GrillHotIconSolidSharp,
    "thin": GrillHotIconThinSharp,
  },
  "sharp-duotone": {
    "light": GrillHotIconLightSharpDuotone,
    "regular": GrillHotIconRegularSharpDuotone,
    "solid": GrillHotIconSolidSharpDuotone,
    "thin": GrillHotIconThinSharpDuotone,
  },
};

export const GrillHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
