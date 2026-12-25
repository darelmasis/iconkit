import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleMoonIconLight as CircleMoonIconLightClassic, CircleMoonIconRegular as CircleMoonIconRegularClassic, CircleMoonIconSolid as CircleMoonIconSolidClassic, CircleMoonIconThin as CircleMoonIconThinClassic } from "../static/classic/c.js";
import { CircleMoonIconDefault as CircleMoonIconDefaultDuotone, CircleMoonIconLight as CircleMoonIconLightDuotone, CircleMoonIconRegular as CircleMoonIconRegularDuotone, CircleMoonIconThin as CircleMoonIconThinDuotone } from "../static/duotone/c.js";
import { CircleMoonIconLight as CircleMoonIconLightSharp, CircleMoonIconRegular as CircleMoonIconRegularSharp, CircleMoonIconSolid as CircleMoonIconSolidSharp, CircleMoonIconThin as CircleMoonIconThinSharp } from "../static/sharp/c.js";
import { CircleMoonIconLight as CircleMoonIconLightSharpDuotone, CircleMoonIconRegular as CircleMoonIconRegularSharpDuotone, CircleMoonIconSolid as CircleMoonIconSolidSharpDuotone, CircleMoonIconThin as CircleMoonIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleMoonIconLightClassic,
    "regular": CircleMoonIconRegularClassic,
    "solid": CircleMoonIconSolidClassic,
    "thin": CircleMoonIconThinClassic,
  },
  "duotone": {
    "default": CircleMoonIconDefaultDuotone,
    "light": CircleMoonIconLightDuotone,
    "regular": CircleMoonIconRegularDuotone,
    "thin": CircleMoonIconThinDuotone,
  },
  "sharp": {
    "light": CircleMoonIconLightSharp,
    "regular": CircleMoonIconRegularSharp,
    "solid": CircleMoonIconSolidSharp,
    "thin": CircleMoonIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleMoonIconLightSharpDuotone,
    "regular": CircleMoonIconRegularSharpDuotone,
    "solid": CircleMoonIconSolidSharpDuotone,
    "thin": CircleMoonIconThinSharpDuotone,
  },
};

export const CircleMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
