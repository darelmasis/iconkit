import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RightLongToLineIconLight as RightLongToLineIconLightClassic, RightLongToLineIconRegular as RightLongToLineIconRegularClassic, RightLongToLineIconSolid as RightLongToLineIconSolidClassic, RightLongToLineIconThin as RightLongToLineIconThinClassic } from "../static/classic/r.js";
import { RightLongToLineIconDefault as RightLongToLineIconDefaultDuotone, RightLongToLineIconLight as RightLongToLineIconLightDuotone, RightLongToLineIconRegular as RightLongToLineIconRegularDuotone, RightLongToLineIconThin as RightLongToLineIconThinDuotone } from "../static/duotone/r.js";
import { RightLongToLineIconLight as RightLongToLineIconLightSharp, RightLongToLineIconRegular as RightLongToLineIconRegularSharp, RightLongToLineIconSolid as RightLongToLineIconSolidSharp, RightLongToLineIconThin as RightLongToLineIconThinSharp } from "../static/sharp/r.js";
import { RightLongToLineIconLight as RightLongToLineIconLightSharpDuotone, RightLongToLineIconRegular as RightLongToLineIconRegularSharpDuotone, RightLongToLineIconSolid as RightLongToLineIconSolidSharpDuotone, RightLongToLineIconThin as RightLongToLineIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RightLongToLineIconLightClassic,
    "regular": RightLongToLineIconRegularClassic,
    "solid": RightLongToLineIconSolidClassic,
    "thin": RightLongToLineIconThinClassic,
  },
  "duotone": {
    "default": RightLongToLineIconDefaultDuotone,
    "light": RightLongToLineIconLightDuotone,
    "regular": RightLongToLineIconRegularDuotone,
    "thin": RightLongToLineIconThinDuotone,
  },
  "sharp": {
    "light": RightLongToLineIconLightSharp,
    "regular": RightLongToLineIconRegularSharp,
    "solid": RightLongToLineIconSolidSharp,
    "thin": RightLongToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": RightLongToLineIconLightSharpDuotone,
    "regular": RightLongToLineIconRegularSharpDuotone,
    "solid": RightLongToLineIconSolidSharpDuotone,
    "thin": RightLongToLineIconThinSharpDuotone,
  },
};

export const RightLongToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
