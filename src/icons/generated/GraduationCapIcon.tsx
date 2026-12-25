import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GraduationCapIconLight as GraduationCapIconLightClassic, GraduationCapIconRegular as GraduationCapIconRegularClassic, GraduationCapIconSolid as GraduationCapIconSolidClassic, GraduationCapIconThin as GraduationCapIconThinClassic } from "../static/classic/g.js";
import { GraduationCapIconDefault as GraduationCapIconDefaultDuotone, GraduationCapIconLight as GraduationCapIconLightDuotone, GraduationCapIconRegular as GraduationCapIconRegularDuotone, GraduationCapIconThin as GraduationCapIconThinDuotone } from "../static/duotone/g.js";
import { GraduationCapIconLight as GraduationCapIconLightSharp, GraduationCapIconRegular as GraduationCapIconRegularSharp, GraduationCapIconSolid as GraduationCapIconSolidSharp, GraduationCapIconThin as GraduationCapIconThinSharp } from "../static/sharp/g.js";
import { GraduationCapIconLight as GraduationCapIconLightSharpDuotone, GraduationCapIconRegular as GraduationCapIconRegularSharpDuotone, GraduationCapIconSolid as GraduationCapIconSolidSharpDuotone, GraduationCapIconThin as GraduationCapIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GraduationCapIconLightClassic,
    "regular": GraduationCapIconRegularClassic,
    "solid": GraduationCapIconSolidClassic,
    "thin": GraduationCapIconThinClassic,
  },
  "duotone": {
    "default": GraduationCapIconDefaultDuotone,
    "light": GraduationCapIconLightDuotone,
    "regular": GraduationCapIconRegularDuotone,
    "thin": GraduationCapIconThinDuotone,
  },
  "sharp": {
    "light": GraduationCapIconLightSharp,
    "regular": GraduationCapIconRegularSharp,
    "solid": GraduationCapIconSolidSharp,
    "thin": GraduationCapIconThinSharp,
  },
  "sharp-duotone": {
    "light": GraduationCapIconLightSharpDuotone,
    "regular": GraduationCapIconRegularSharpDuotone,
    "solid": GraduationCapIconSolidSharpDuotone,
    "thin": GraduationCapIconThinSharpDuotone,
  },
};

export const GraduationCapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
