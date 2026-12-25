import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingCircleCheckIconLight as BuildingCircleCheckIconLightClassic, BuildingCircleCheckIconRegular as BuildingCircleCheckIconRegularClassic, BuildingCircleCheckIconSolid as BuildingCircleCheckIconSolidClassic, BuildingCircleCheckIconThin as BuildingCircleCheckIconThinClassic } from "../static/classic/b.js";
import { BuildingCircleCheckIconDefault as BuildingCircleCheckIconDefaultDuotone, BuildingCircleCheckIconLight as BuildingCircleCheckIconLightDuotone, BuildingCircleCheckIconRegular as BuildingCircleCheckIconRegularDuotone, BuildingCircleCheckIconThin as BuildingCircleCheckIconThinDuotone } from "../static/duotone/b.js";
import { BuildingCircleCheckIconLight as BuildingCircleCheckIconLightSharp, BuildingCircleCheckIconRegular as BuildingCircleCheckIconRegularSharp, BuildingCircleCheckIconSolid as BuildingCircleCheckIconSolidSharp, BuildingCircleCheckIconThin as BuildingCircleCheckIconThinSharp } from "../static/sharp/b.js";
import { BuildingCircleCheckIconLight as BuildingCircleCheckIconLightSharpDuotone, BuildingCircleCheckIconRegular as BuildingCircleCheckIconRegularSharpDuotone, BuildingCircleCheckIconSolid as BuildingCircleCheckIconSolidSharpDuotone, BuildingCircleCheckIconThin as BuildingCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingCircleCheckIconLightClassic,
    "regular": BuildingCircleCheckIconRegularClassic,
    "solid": BuildingCircleCheckIconSolidClassic,
    "thin": BuildingCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": BuildingCircleCheckIconDefaultDuotone,
    "light": BuildingCircleCheckIconLightDuotone,
    "regular": BuildingCircleCheckIconRegularDuotone,
    "thin": BuildingCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": BuildingCircleCheckIconLightSharp,
    "regular": BuildingCircleCheckIconRegularSharp,
    "solid": BuildingCircleCheckIconSolidSharp,
    "thin": BuildingCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingCircleCheckIconLightSharpDuotone,
    "regular": BuildingCircleCheckIconRegularSharpDuotone,
    "solid": BuildingCircleCheckIconSolidSharpDuotone,
    "thin": BuildingCircleCheckIconThinSharpDuotone,
  },
};

export const BuildingCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
