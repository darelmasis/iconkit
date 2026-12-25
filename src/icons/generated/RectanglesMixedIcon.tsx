import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectanglesMixedIconLight as RectanglesMixedIconLightClassic, RectanglesMixedIconRegular as RectanglesMixedIconRegularClassic, RectanglesMixedIconSolid as RectanglesMixedIconSolidClassic, RectanglesMixedIconThin as RectanglesMixedIconThinClassic } from "../static/classic/r.js";
import { RectanglesMixedIconDefault as RectanglesMixedIconDefaultDuotone, RectanglesMixedIconLight as RectanglesMixedIconLightDuotone, RectanglesMixedIconRegular as RectanglesMixedIconRegularDuotone, RectanglesMixedIconThin as RectanglesMixedIconThinDuotone } from "../static/duotone/r.js";
import { RectanglesMixedIconLight as RectanglesMixedIconLightSharp, RectanglesMixedIconRegular as RectanglesMixedIconRegularSharp, RectanglesMixedIconSolid as RectanglesMixedIconSolidSharp, RectanglesMixedIconThin as RectanglesMixedIconThinSharp } from "../static/sharp/r.js";
import { RectanglesMixedIconLight as RectanglesMixedIconLightSharpDuotone, RectanglesMixedIconRegular as RectanglesMixedIconRegularSharpDuotone, RectanglesMixedIconSolid as RectanglesMixedIconSolidSharpDuotone, RectanglesMixedIconThin as RectanglesMixedIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectanglesMixedIconLightClassic,
    "regular": RectanglesMixedIconRegularClassic,
    "solid": RectanglesMixedIconSolidClassic,
    "thin": RectanglesMixedIconThinClassic,
  },
  "duotone": {
    "default": RectanglesMixedIconDefaultDuotone,
    "light": RectanglesMixedIconLightDuotone,
    "regular": RectanglesMixedIconRegularDuotone,
    "thin": RectanglesMixedIconThinDuotone,
  },
  "sharp": {
    "light": RectanglesMixedIconLightSharp,
    "regular": RectanglesMixedIconRegularSharp,
    "solid": RectanglesMixedIconSolidSharp,
    "thin": RectanglesMixedIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectanglesMixedIconLightSharpDuotone,
    "regular": RectanglesMixedIconRegularSharpDuotone,
    "solid": RectanglesMixedIconSolidSharpDuotone,
    "thin": RectanglesMixedIconThinSharpDuotone,
  },
};

export const RectanglesMixedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
