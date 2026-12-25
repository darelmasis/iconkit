import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleApiIconLight as RectangleApiIconLightClassic, RectangleApiIconRegular as RectangleApiIconRegularClassic, RectangleApiIconSolid as RectangleApiIconSolidClassic, RectangleApiIconThin as RectangleApiIconThinClassic } from "../static/classic/r.js";
import { RectangleApiIconDefault as RectangleApiIconDefaultDuotone, RectangleApiIconLight as RectangleApiIconLightDuotone, RectangleApiIconRegular as RectangleApiIconRegularDuotone, RectangleApiIconThin as RectangleApiIconThinDuotone } from "../static/duotone/r.js";
import { RectangleApiIconLight as RectangleApiIconLightSharp, RectangleApiIconRegular as RectangleApiIconRegularSharp, RectangleApiIconSolid as RectangleApiIconSolidSharp, RectangleApiIconThin as RectangleApiIconThinSharp } from "../static/sharp/r.js";
import { RectangleApiIconLight as RectangleApiIconLightSharpDuotone, RectangleApiIconRegular as RectangleApiIconRegularSharpDuotone, RectangleApiIconSolid as RectangleApiIconSolidSharpDuotone, RectangleApiIconThin as RectangleApiIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleApiIconLightClassic,
    "regular": RectangleApiIconRegularClassic,
    "solid": RectangleApiIconSolidClassic,
    "thin": RectangleApiIconThinClassic,
  },
  "duotone": {
    "default": RectangleApiIconDefaultDuotone,
    "light": RectangleApiIconLightDuotone,
    "regular": RectangleApiIconRegularDuotone,
    "thin": RectangleApiIconThinDuotone,
  },
  "sharp": {
    "light": RectangleApiIconLightSharp,
    "regular": RectangleApiIconRegularSharp,
    "solid": RectangleApiIconSolidSharp,
    "thin": RectangleApiIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleApiIconLightSharpDuotone,
    "regular": RectangleApiIconRegularSharpDuotone,
    "solid": RectangleApiIconSolidSharpDuotone,
    "thin": RectangleApiIconThinSharpDuotone,
  },
};

export const RectangleApiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
