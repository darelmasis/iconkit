import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleTimesIconLight as RectangleTimesIconLightClassic, RectangleTimesIconRegular as RectangleTimesIconRegularClassic, RectangleTimesIconSolid as RectangleTimesIconSolidClassic, RectangleTimesIconThin as RectangleTimesIconThinClassic } from "../static/classic/r.js";
import { RectangleTimesIconDefault as RectangleTimesIconDefaultDuotone, RectangleTimesIconLight as RectangleTimesIconLightDuotone, RectangleTimesIconRegular as RectangleTimesIconRegularDuotone, RectangleTimesIconThin as RectangleTimesIconThinDuotone } from "../static/duotone/r.js";
import { RectangleTimesIconLight as RectangleTimesIconLightSharp, RectangleTimesIconRegular as RectangleTimesIconRegularSharp, RectangleTimesIconSolid as RectangleTimesIconSolidSharp, RectangleTimesIconThin as RectangleTimesIconThinSharp } from "../static/sharp/r.js";
import { RectangleTimesIconLight as RectangleTimesIconLightSharpDuotone, RectangleTimesIconRegular as RectangleTimesIconRegularSharpDuotone, RectangleTimesIconSolid as RectangleTimesIconSolidSharpDuotone, RectangleTimesIconThin as RectangleTimesIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleTimesIconLightClassic,
    "regular": RectangleTimesIconRegularClassic,
    "solid": RectangleTimesIconSolidClassic,
    "thin": RectangleTimesIconThinClassic,
  },
  "duotone": {
    "default": RectangleTimesIconDefaultDuotone,
    "light": RectangleTimesIconLightDuotone,
    "regular": RectangleTimesIconRegularDuotone,
    "thin": RectangleTimesIconThinDuotone,
  },
  "sharp": {
    "light": RectangleTimesIconLightSharp,
    "regular": RectangleTimesIconRegularSharp,
    "solid": RectangleTimesIconSolidSharp,
    "thin": RectangleTimesIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleTimesIconLightSharpDuotone,
    "regular": RectangleTimesIconRegularSharpDuotone,
    "solid": RectangleTimesIconSolidSharpDuotone,
    "thin": RectangleTimesIconThinSharpDuotone,
  },
};

export const RectangleTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
