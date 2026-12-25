import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingUnIconLight as BuildingUnIconLightClassic, BuildingUnIconRegular as BuildingUnIconRegularClassic, BuildingUnIconSolid as BuildingUnIconSolidClassic, BuildingUnIconThin as BuildingUnIconThinClassic } from "../static/classic/b.js";
import { BuildingUnIconDefault as BuildingUnIconDefaultDuotone, BuildingUnIconLight as BuildingUnIconLightDuotone, BuildingUnIconRegular as BuildingUnIconRegularDuotone, BuildingUnIconThin as BuildingUnIconThinDuotone } from "../static/duotone/b.js";
import { BuildingUnIconLight as BuildingUnIconLightSharp, BuildingUnIconRegular as BuildingUnIconRegularSharp, BuildingUnIconSolid as BuildingUnIconSolidSharp, BuildingUnIconThin as BuildingUnIconThinSharp } from "../static/sharp/b.js";
import { BuildingUnIconLight as BuildingUnIconLightSharpDuotone, BuildingUnIconRegular as BuildingUnIconRegularSharpDuotone, BuildingUnIconSolid as BuildingUnIconSolidSharpDuotone, BuildingUnIconThin as BuildingUnIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingUnIconLightClassic,
    "regular": BuildingUnIconRegularClassic,
    "solid": BuildingUnIconSolidClassic,
    "thin": BuildingUnIconThinClassic,
  },
  "duotone": {
    "default": BuildingUnIconDefaultDuotone,
    "light": BuildingUnIconLightDuotone,
    "regular": BuildingUnIconRegularDuotone,
    "thin": BuildingUnIconThinDuotone,
  },
  "sharp": {
    "light": BuildingUnIconLightSharp,
    "regular": BuildingUnIconRegularSharp,
    "solid": BuildingUnIconSolidSharp,
    "thin": BuildingUnIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingUnIconLightSharpDuotone,
    "regular": BuildingUnIconRegularSharpDuotone,
    "solid": BuildingUnIconSolidSharpDuotone,
    "thin": BuildingUnIconThinSharpDuotone,
  },
};

export const BuildingUnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
