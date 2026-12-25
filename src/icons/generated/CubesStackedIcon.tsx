import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CubesStackedIconLight as CubesStackedIconLightClassic, CubesStackedIconRegular as CubesStackedIconRegularClassic, CubesStackedIconSolid as CubesStackedIconSolidClassic, CubesStackedIconThin as CubesStackedIconThinClassic } from "../static/classic/c.js";
import { CubesStackedIconDefault as CubesStackedIconDefaultDuotone, CubesStackedIconLight as CubesStackedIconLightDuotone, CubesStackedIconRegular as CubesStackedIconRegularDuotone, CubesStackedIconThin as CubesStackedIconThinDuotone } from "../static/duotone/c.js";
import { CubesStackedIconLight as CubesStackedIconLightSharp, CubesStackedIconRegular as CubesStackedIconRegularSharp, CubesStackedIconSolid as CubesStackedIconSolidSharp, CubesStackedIconThin as CubesStackedIconThinSharp } from "../static/sharp/c.js";
import { CubesStackedIconLight as CubesStackedIconLightSharpDuotone, CubesStackedIconRegular as CubesStackedIconRegularSharpDuotone, CubesStackedIconSolid as CubesStackedIconSolidSharpDuotone, CubesStackedIconThin as CubesStackedIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CubesStackedIconLightClassic,
    "regular": CubesStackedIconRegularClassic,
    "solid": CubesStackedIconSolidClassic,
    "thin": CubesStackedIconThinClassic,
  },
  "duotone": {
    "default": CubesStackedIconDefaultDuotone,
    "light": CubesStackedIconLightDuotone,
    "regular": CubesStackedIconRegularDuotone,
    "thin": CubesStackedIconThinDuotone,
  },
  "sharp": {
    "light": CubesStackedIconLightSharp,
    "regular": CubesStackedIconRegularSharp,
    "solid": CubesStackedIconSolidSharp,
    "thin": CubesStackedIconThinSharp,
  },
  "sharp-duotone": {
    "light": CubesStackedIconLightSharpDuotone,
    "regular": CubesStackedIconRegularSharpDuotone,
    "solid": CubesStackedIconSolidSharpDuotone,
    "thin": CubesStackedIconThinSharpDuotone,
  },
};

export const CubesStackedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
