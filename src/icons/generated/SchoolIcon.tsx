import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SchoolIconLight as SchoolIconLightClassic, SchoolIconRegular as SchoolIconRegularClassic, SchoolIconSolid as SchoolIconSolidClassic, SchoolIconThin as SchoolIconThinClassic } from "../static/classic/s.js";
import { SchoolIconDefault as SchoolIconDefaultDuotone, SchoolIconLight as SchoolIconLightDuotone, SchoolIconRegular as SchoolIconRegularDuotone, SchoolIconThin as SchoolIconThinDuotone } from "../static/duotone/s.js";
import { SchoolIconLight as SchoolIconLightSharp, SchoolIconRegular as SchoolIconRegularSharp, SchoolIconSolid as SchoolIconSolidSharp, SchoolIconThin as SchoolIconThinSharp } from "../static/sharp/s.js";
import { SchoolIconLight as SchoolIconLightSharpDuotone, SchoolIconRegular as SchoolIconRegularSharpDuotone, SchoolIconSolid as SchoolIconSolidSharpDuotone, SchoolIconThin as SchoolIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SchoolIconLightClassic,
    "regular": SchoolIconRegularClassic,
    "solid": SchoolIconSolidClassic,
    "thin": SchoolIconThinClassic,
  },
  "duotone": {
    "default": SchoolIconDefaultDuotone,
    "light": SchoolIconLightDuotone,
    "regular": SchoolIconRegularDuotone,
    "thin": SchoolIconThinDuotone,
  },
  "sharp": {
    "light": SchoolIconLightSharp,
    "regular": SchoolIconRegularSharp,
    "solid": SchoolIconSolidSharp,
    "thin": SchoolIconThinSharp,
  },
  "sharp-duotone": {
    "light": SchoolIconLightSharpDuotone,
    "regular": SchoolIconRegularSharpDuotone,
    "solid": SchoolIconSolidSharpDuotone,
    "thin": SchoolIconThinSharpDuotone,
  },
};

export const SchoolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
