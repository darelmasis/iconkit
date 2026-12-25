import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SchoolFlagIconLight as SchoolFlagIconLightClassic, SchoolFlagIconRegular as SchoolFlagIconRegularClassic, SchoolFlagIconSolid as SchoolFlagIconSolidClassic, SchoolFlagIconThin as SchoolFlagIconThinClassic } from "../static/classic/s.js";
import { SchoolFlagIconDefault as SchoolFlagIconDefaultDuotone, SchoolFlagIconLight as SchoolFlagIconLightDuotone, SchoolFlagIconRegular as SchoolFlagIconRegularDuotone, SchoolFlagIconThin as SchoolFlagIconThinDuotone } from "../static/duotone/s.js";
import { SchoolFlagIconLight as SchoolFlagIconLightSharp, SchoolFlagIconRegular as SchoolFlagIconRegularSharp, SchoolFlagIconSolid as SchoolFlagIconSolidSharp, SchoolFlagIconThin as SchoolFlagIconThinSharp } from "../static/sharp/s.js";
import { SchoolFlagIconLight as SchoolFlagIconLightSharpDuotone, SchoolFlagIconRegular as SchoolFlagIconRegularSharpDuotone, SchoolFlagIconSolid as SchoolFlagIconSolidSharpDuotone, SchoolFlagIconThin as SchoolFlagIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SchoolFlagIconLightClassic,
    "regular": SchoolFlagIconRegularClassic,
    "solid": SchoolFlagIconSolidClassic,
    "thin": SchoolFlagIconThinClassic,
  },
  "duotone": {
    "default": SchoolFlagIconDefaultDuotone,
    "light": SchoolFlagIconLightDuotone,
    "regular": SchoolFlagIconRegularDuotone,
    "thin": SchoolFlagIconThinDuotone,
  },
  "sharp": {
    "light": SchoolFlagIconLightSharp,
    "regular": SchoolFlagIconRegularSharp,
    "solid": SchoolFlagIconSolidSharp,
    "thin": SchoolFlagIconThinSharp,
  },
  "sharp-duotone": {
    "light": SchoolFlagIconLightSharpDuotone,
    "regular": SchoolFlagIconRegularSharpDuotone,
    "solid": SchoolFlagIconSolidSharpDuotone,
    "thin": SchoolFlagIconThinSharpDuotone,
  },
};

export const SchoolFlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
