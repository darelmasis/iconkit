import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleNewIconLight as RectangleNewIconLightClassic, RectangleNewIconRegular as RectangleNewIconRegularClassic, RectangleNewIconSolid as RectangleNewIconSolidClassic, RectangleNewIconThin as RectangleNewIconThinClassic } from "../static/classic/r.js";
import { RectangleNewIconDefault as RectangleNewIconDefaultDuotone, RectangleNewIconLight as RectangleNewIconLightDuotone, RectangleNewIconRegular as RectangleNewIconRegularDuotone, RectangleNewIconThin as RectangleNewIconThinDuotone } from "../static/duotone/r.js";
import { RectangleNewIconLight as RectangleNewIconLightSharp, RectangleNewIconRegular as RectangleNewIconRegularSharp, RectangleNewIconSolid as RectangleNewIconSolidSharp, RectangleNewIconThin as RectangleNewIconThinSharp } from "../static/sharp/r.js";
import { RectangleNewIconLight as RectangleNewIconLightSharpDuotone, RectangleNewIconRegular as RectangleNewIconRegularSharpDuotone, RectangleNewIconSolid as RectangleNewIconSolidSharpDuotone, RectangleNewIconThin as RectangleNewIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleNewIconLightClassic,
    "regular": RectangleNewIconRegularClassic,
    "solid": RectangleNewIconSolidClassic,
    "thin": RectangleNewIconThinClassic,
  },
  "duotone": {
    "default": RectangleNewIconDefaultDuotone,
    "light": RectangleNewIconLightDuotone,
    "regular": RectangleNewIconRegularDuotone,
    "thin": RectangleNewIconThinDuotone,
  },
  "sharp": {
    "light": RectangleNewIconLightSharp,
    "regular": RectangleNewIconRegularSharp,
    "solid": RectangleNewIconSolidSharp,
    "thin": RectangleNewIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleNewIconLightSharpDuotone,
    "regular": RectangleNewIconRegularSharpDuotone,
    "solid": RectangleNewIconSolidSharpDuotone,
    "thin": RectangleNewIconThinSharpDuotone,
  },
};

export const RectangleNewIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
