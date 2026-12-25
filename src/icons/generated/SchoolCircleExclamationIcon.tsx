import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SchoolCircleExclamationIconLight as SchoolCircleExclamationIconLightClassic, SchoolCircleExclamationIconRegular as SchoolCircleExclamationIconRegularClassic, SchoolCircleExclamationIconSolid as SchoolCircleExclamationIconSolidClassic, SchoolCircleExclamationIconThin as SchoolCircleExclamationIconThinClassic } from "../static/classic/s.js";
import { SchoolCircleExclamationIconDefault as SchoolCircleExclamationIconDefaultDuotone, SchoolCircleExclamationIconLight as SchoolCircleExclamationIconLightDuotone, SchoolCircleExclamationIconRegular as SchoolCircleExclamationIconRegularDuotone, SchoolCircleExclamationIconThin as SchoolCircleExclamationIconThinDuotone } from "../static/duotone/s.js";
import { SchoolCircleExclamationIconLight as SchoolCircleExclamationIconLightSharp, SchoolCircleExclamationIconRegular as SchoolCircleExclamationIconRegularSharp, SchoolCircleExclamationIconSolid as SchoolCircleExclamationIconSolidSharp, SchoolCircleExclamationIconThin as SchoolCircleExclamationIconThinSharp } from "../static/sharp/s.js";
import { SchoolCircleExclamationIconLight as SchoolCircleExclamationIconLightSharpDuotone, SchoolCircleExclamationIconRegular as SchoolCircleExclamationIconRegularSharpDuotone, SchoolCircleExclamationIconSolid as SchoolCircleExclamationIconSolidSharpDuotone, SchoolCircleExclamationIconThin as SchoolCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SchoolCircleExclamationIconLightClassic,
    "regular": SchoolCircleExclamationIconRegularClassic,
    "solid": SchoolCircleExclamationIconSolidClassic,
    "thin": SchoolCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": SchoolCircleExclamationIconDefaultDuotone,
    "light": SchoolCircleExclamationIconLightDuotone,
    "regular": SchoolCircleExclamationIconRegularDuotone,
    "thin": SchoolCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": SchoolCircleExclamationIconLightSharp,
    "regular": SchoolCircleExclamationIconRegularSharp,
    "solid": SchoolCircleExclamationIconSolidSharp,
    "thin": SchoolCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": SchoolCircleExclamationIconLightSharpDuotone,
    "regular": SchoolCircleExclamationIconRegularSharpDuotone,
    "solid": SchoolCircleExclamationIconSolidSharpDuotone,
    "thin": SchoolCircleExclamationIconThinSharpDuotone,
  },
};

export const SchoolCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
