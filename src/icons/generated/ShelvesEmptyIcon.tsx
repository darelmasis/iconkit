import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShelvesEmptyIconLight as ShelvesEmptyIconLightClassic, ShelvesEmptyIconRegular as ShelvesEmptyIconRegularClassic, ShelvesEmptyIconSolid as ShelvesEmptyIconSolidClassic, ShelvesEmptyIconThin as ShelvesEmptyIconThinClassic } from "../static/classic/s.js";
import { ShelvesEmptyIconLight as ShelvesEmptyIconLightDuotone, ShelvesEmptyIconRegular as ShelvesEmptyIconRegularDuotone, ShelvesEmptyIconThin as ShelvesEmptyIconThinDuotone } from "../static/duotone/s.js";
import { ShelvesEmptyIconLight as ShelvesEmptyIconLightSharp, ShelvesEmptyIconRegular as ShelvesEmptyIconRegularSharp, ShelvesEmptyIconSolid as ShelvesEmptyIconSolidSharp, ShelvesEmptyIconThin as ShelvesEmptyIconThinSharp } from "../static/sharp/s.js";
import { ShelvesEmptyIconLight as ShelvesEmptyIconLightSharpDuotone, ShelvesEmptyIconRegular as ShelvesEmptyIconRegularSharpDuotone, ShelvesEmptyIconThin as ShelvesEmptyIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShelvesEmptyIconLightClassic,
    "regular": ShelvesEmptyIconRegularClassic,
    "solid": ShelvesEmptyIconSolidClassic,
    "thin": ShelvesEmptyIconThinClassic,
  },
  "duotone": {
    "light": ShelvesEmptyIconLightDuotone,
    "regular": ShelvesEmptyIconRegularDuotone,
    "thin": ShelvesEmptyIconThinDuotone,
  },
  "sharp": {
    "light": ShelvesEmptyIconLightSharp,
    "regular": ShelvesEmptyIconRegularSharp,
    "solid": ShelvesEmptyIconSolidSharp,
    "thin": ShelvesEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShelvesEmptyIconLightSharpDuotone,
    "regular": ShelvesEmptyIconRegularSharpDuotone,
    "thin": ShelvesEmptyIconThinSharpDuotone,
  },
};

export const ShelvesEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
