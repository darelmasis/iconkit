import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SchoolCircleXmarkIconLight as SchoolCircleXmarkIconLightClassic, SchoolCircleXmarkIconRegular as SchoolCircleXmarkIconRegularClassic, SchoolCircleXmarkIconSolid as SchoolCircleXmarkIconSolidClassic, SchoolCircleXmarkIconThin as SchoolCircleXmarkIconThinClassic } from "../static/classic/s.js";
import { SchoolCircleXmarkIconDefault as SchoolCircleXmarkIconDefaultDuotone, SchoolCircleXmarkIconLight as SchoolCircleXmarkIconLightDuotone, SchoolCircleXmarkIconRegular as SchoolCircleXmarkIconRegularDuotone, SchoolCircleXmarkIconThin as SchoolCircleXmarkIconThinDuotone } from "../static/duotone/s.js";
import { SchoolCircleXmarkIconLight as SchoolCircleXmarkIconLightSharp, SchoolCircleXmarkIconRegular as SchoolCircleXmarkIconRegularSharp, SchoolCircleXmarkIconSolid as SchoolCircleXmarkIconSolidSharp, SchoolCircleXmarkIconThin as SchoolCircleXmarkIconThinSharp } from "../static/sharp/s.js";
import { SchoolCircleXmarkIconLight as SchoolCircleXmarkIconLightSharpDuotone, SchoolCircleXmarkIconRegular as SchoolCircleXmarkIconRegularSharpDuotone, SchoolCircleXmarkIconSolid as SchoolCircleXmarkIconSolidSharpDuotone, SchoolCircleXmarkIconThin as SchoolCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SchoolCircleXmarkIconLightClassic,
    "regular": SchoolCircleXmarkIconRegularClassic,
    "solid": SchoolCircleXmarkIconSolidClassic,
    "thin": SchoolCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": SchoolCircleXmarkIconDefaultDuotone,
    "light": SchoolCircleXmarkIconLightDuotone,
    "regular": SchoolCircleXmarkIconRegularDuotone,
    "thin": SchoolCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": SchoolCircleXmarkIconLightSharp,
    "regular": SchoolCircleXmarkIconRegularSharp,
    "solid": SchoolCircleXmarkIconSolidSharp,
    "thin": SchoolCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": SchoolCircleXmarkIconLightSharpDuotone,
    "regular": SchoolCircleXmarkIconRegularSharpDuotone,
    "solid": SchoolCircleXmarkIconSolidSharpDuotone,
    "thin": SchoolCircleXmarkIconThinSharpDuotone,
  },
};

export const SchoolCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
