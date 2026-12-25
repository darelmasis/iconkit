import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Grid2MinusIconLight as Grid2MinusIconLightClassic, Grid2MinusIconRegular as Grid2MinusIconRegularClassic, Grid2MinusIconSolid as Grid2MinusIconSolidClassic, Grid2MinusIconThin as Grid2MinusIconThinClassic } from "../static/classic/g.js";
import { Grid2MinusIconDefault as Grid2MinusIconDefaultDuotone, Grid2MinusIconLight as Grid2MinusIconLightDuotone, Grid2MinusIconRegular as Grid2MinusIconRegularDuotone, Grid2MinusIconThin as Grid2MinusIconThinDuotone } from "../static/duotone/g.js";
import { Grid2MinusIconLight as Grid2MinusIconLightSharp, Grid2MinusIconRegular as Grid2MinusIconRegularSharp, Grid2MinusIconSolid as Grid2MinusIconSolidSharp, Grid2MinusIconThin as Grid2MinusIconThinSharp } from "../static/sharp/g.js";
import { Grid2MinusIconLight as Grid2MinusIconLightSharpDuotone, Grid2MinusIconRegular as Grid2MinusIconRegularSharpDuotone, Grid2MinusIconSolid as Grid2MinusIconSolidSharpDuotone, Grid2MinusIconThin as Grid2MinusIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Grid2MinusIconLightClassic,
    "regular": Grid2MinusIconRegularClassic,
    "solid": Grid2MinusIconSolidClassic,
    "thin": Grid2MinusIconThinClassic,
  },
  "duotone": {
    "default": Grid2MinusIconDefaultDuotone,
    "light": Grid2MinusIconLightDuotone,
    "regular": Grid2MinusIconRegularDuotone,
    "thin": Grid2MinusIconThinDuotone,
  },
  "sharp": {
    "light": Grid2MinusIconLightSharp,
    "regular": Grid2MinusIconRegularSharp,
    "solid": Grid2MinusIconSolidSharp,
    "thin": Grid2MinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": Grid2MinusIconLightSharpDuotone,
    "regular": Grid2MinusIconRegularSharpDuotone,
    "solid": Grid2MinusIconSolidSharpDuotone,
    "thin": Grid2MinusIconThinSharpDuotone,
  },
};

export const Grid2MinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
