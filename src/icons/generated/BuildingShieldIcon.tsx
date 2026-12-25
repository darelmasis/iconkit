import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingShieldIconLight as BuildingShieldIconLightClassic, BuildingShieldIconRegular as BuildingShieldIconRegularClassic, BuildingShieldIconSolid as BuildingShieldIconSolidClassic, BuildingShieldIconThin as BuildingShieldIconThinClassic } from "../static/classic/b.js";
import { BuildingShieldIconDefault as BuildingShieldIconDefaultDuotone, BuildingShieldIconLight as BuildingShieldIconLightDuotone, BuildingShieldIconRegular as BuildingShieldIconRegularDuotone, BuildingShieldIconThin as BuildingShieldIconThinDuotone } from "../static/duotone/b.js";
import { BuildingShieldIconLight as BuildingShieldIconLightSharp, BuildingShieldIconRegular as BuildingShieldIconRegularSharp, BuildingShieldIconSolid as BuildingShieldIconSolidSharp, BuildingShieldIconThin as BuildingShieldIconThinSharp } from "../static/sharp/b.js";
import { BuildingShieldIconLight as BuildingShieldIconLightSharpDuotone, BuildingShieldIconRegular as BuildingShieldIconRegularSharpDuotone, BuildingShieldIconSolid as BuildingShieldIconSolidSharpDuotone, BuildingShieldIconThin as BuildingShieldIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingShieldIconLightClassic,
    "regular": BuildingShieldIconRegularClassic,
    "solid": BuildingShieldIconSolidClassic,
    "thin": BuildingShieldIconThinClassic,
  },
  "duotone": {
    "default": BuildingShieldIconDefaultDuotone,
    "light": BuildingShieldIconLightDuotone,
    "regular": BuildingShieldIconRegularDuotone,
    "thin": BuildingShieldIconThinDuotone,
  },
  "sharp": {
    "light": BuildingShieldIconLightSharp,
    "regular": BuildingShieldIconRegularSharp,
    "solid": BuildingShieldIconSolidSharp,
    "thin": BuildingShieldIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingShieldIconLightSharpDuotone,
    "regular": BuildingShieldIconRegularSharpDuotone,
    "solid": BuildingShieldIconSolidSharpDuotone,
    "thin": BuildingShieldIconThinSharpDuotone,
  },
};

export const BuildingShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
