import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FIconLight as FIconLightClassic, FIconRegular as FIconRegularClassic, FIconSolid as FIconSolidClassic, FIconThin as FIconThinClassic } from "../static/classic/f.js";
import { FIconLight as FIconLightDuotone, FIconRegular as FIconRegularDuotone, FIconThin as FIconThinDuotone } from "../static/duotone/f.js";
import { FIconLight as FIconLightSharp, FIconRegular as FIconRegularSharp, FIconSolid as FIconSolidSharp, FIconThin as FIconThinSharp } from "../static/sharp/f.js";
import { FIconLight as FIconLightSharpDuotone, FIconRegular as FIconRegularSharpDuotone, FIconThin as FIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FIconLightClassic,
    "regular": FIconRegularClassic,
    "solid": FIconSolidClassic,
    "thin": FIconThinClassic,
  },
  "duotone": {
    "light": FIconLightDuotone,
    "regular": FIconRegularDuotone,
    "thin": FIconThinDuotone,
  },
  "sharp": {
    "light": FIconLightSharp,
    "regular": FIconRegularSharp,
    "solid": FIconSolidSharp,
    "thin": FIconThinSharp,
  },
  "sharp-duotone": {
    "light": FIconLightSharpDuotone,
    "regular": FIconRegularSharpDuotone,
    "thin": FIconThinSharpDuotone,
  },
};

export const FIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
