import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingMagnifyingGlassIconLight as BuildingMagnifyingGlassIconLightClassic, BuildingMagnifyingGlassIconRegular as BuildingMagnifyingGlassIconRegularClassic, BuildingMagnifyingGlassIconSolid as BuildingMagnifyingGlassIconSolidClassic, BuildingMagnifyingGlassIconThin as BuildingMagnifyingGlassIconThinClassic } from "../static/classic/b.js";
import { BuildingMagnifyingGlassIconDefault as BuildingMagnifyingGlassIconDefaultDuotone, BuildingMagnifyingGlassIconLight as BuildingMagnifyingGlassIconLightDuotone, BuildingMagnifyingGlassIconRegular as BuildingMagnifyingGlassIconRegularDuotone, BuildingMagnifyingGlassIconThin as BuildingMagnifyingGlassIconThinDuotone } from "../static/duotone/b.js";
import { BuildingMagnifyingGlassIconLight as BuildingMagnifyingGlassIconLightSharp, BuildingMagnifyingGlassIconRegular as BuildingMagnifyingGlassIconRegularSharp, BuildingMagnifyingGlassIconSolid as BuildingMagnifyingGlassIconSolidSharp, BuildingMagnifyingGlassIconThin as BuildingMagnifyingGlassIconThinSharp } from "../static/sharp/b.js";
import { BuildingMagnifyingGlassIconLight as BuildingMagnifyingGlassIconLightSharpDuotone, BuildingMagnifyingGlassIconRegular as BuildingMagnifyingGlassIconRegularSharpDuotone, BuildingMagnifyingGlassIconSolid as BuildingMagnifyingGlassIconSolidSharpDuotone, BuildingMagnifyingGlassIconThin as BuildingMagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingMagnifyingGlassIconLightClassic,
    "regular": BuildingMagnifyingGlassIconRegularClassic,
    "solid": BuildingMagnifyingGlassIconSolidClassic,
    "thin": BuildingMagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": BuildingMagnifyingGlassIconDefaultDuotone,
    "light": BuildingMagnifyingGlassIconLightDuotone,
    "regular": BuildingMagnifyingGlassIconRegularDuotone,
    "thin": BuildingMagnifyingGlassIconThinDuotone,
  },
  "sharp": {
    "light": BuildingMagnifyingGlassIconLightSharp,
    "regular": BuildingMagnifyingGlassIconRegularSharp,
    "solid": BuildingMagnifyingGlassIconSolidSharp,
    "thin": BuildingMagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingMagnifyingGlassIconLightSharpDuotone,
    "regular": BuildingMagnifyingGlassIconRegularSharpDuotone,
    "solid": BuildingMagnifyingGlassIconSolidSharpDuotone,
    "thin": BuildingMagnifyingGlassIconThinSharpDuotone,
  },
};

export const BuildingMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
