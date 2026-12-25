import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingCircleXmarkIconLight as BuildingCircleXmarkIconLightClassic, BuildingCircleXmarkIconRegular as BuildingCircleXmarkIconRegularClassic, BuildingCircleXmarkIconSolid as BuildingCircleXmarkIconSolidClassic, BuildingCircleXmarkIconThin as BuildingCircleXmarkIconThinClassic } from "../static/classic/b.js";
import { BuildingCircleXmarkIconDefault as BuildingCircleXmarkIconDefaultDuotone, BuildingCircleXmarkIconLight as BuildingCircleXmarkIconLightDuotone, BuildingCircleXmarkIconRegular as BuildingCircleXmarkIconRegularDuotone, BuildingCircleXmarkIconThin as BuildingCircleXmarkIconThinDuotone } from "../static/duotone/b.js";
import { BuildingCircleXmarkIconLight as BuildingCircleXmarkIconLightSharp, BuildingCircleXmarkIconRegular as BuildingCircleXmarkIconRegularSharp, BuildingCircleXmarkIconSolid as BuildingCircleXmarkIconSolidSharp, BuildingCircleXmarkIconThin as BuildingCircleXmarkIconThinSharp } from "../static/sharp/b.js";
import { BuildingCircleXmarkIconLight as BuildingCircleXmarkIconLightSharpDuotone, BuildingCircleXmarkIconRegular as BuildingCircleXmarkIconRegularSharpDuotone, BuildingCircleXmarkIconSolid as BuildingCircleXmarkIconSolidSharpDuotone, BuildingCircleXmarkIconThin as BuildingCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingCircleXmarkIconLightClassic,
    "regular": BuildingCircleXmarkIconRegularClassic,
    "solid": BuildingCircleXmarkIconSolidClassic,
    "thin": BuildingCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": BuildingCircleXmarkIconDefaultDuotone,
    "light": BuildingCircleXmarkIconLightDuotone,
    "regular": BuildingCircleXmarkIconRegularDuotone,
    "thin": BuildingCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": BuildingCircleXmarkIconLightSharp,
    "regular": BuildingCircleXmarkIconRegularSharp,
    "solid": BuildingCircleXmarkIconSolidSharp,
    "thin": BuildingCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingCircleXmarkIconLightSharpDuotone,
    "regular": BuildingCircleXmarkIconRegularSharpDuotone,
    "solid": BuildingCircleXmarkIconSolidSharpDuotone,
    "thin": BuildingCircleXmarkIconThinSharpDuotone,
  },
};

export const BuildingCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
