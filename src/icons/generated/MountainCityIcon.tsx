import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MountainCityIconLight as MountainCityIconLightClassic, MountainCityIconRegular as MountainCityIconRegularClassic, MountainCityIconSolid as MountainCityIconSolidClassic, MountainCityIconThin as MountainCityIconThinClassic } from "../static/classic/m.js";
import { MountainCityIconDefault as MountainCityIconDefaultDuotone, MountainCityIconLight as MountainCityIconLightDuotone, MountainCityIconRegular as MountainCityIconRegularDuotone, MountainCityIconThin as MountainCityIconThinDuotone } from "../static/duotone/m.js";
import { MountainCityIconLight as MountainCityIconLightSharp, MountainCityIconRegular as MountainCityIconRegularSharp, MountainCityIconSolid as MountainCityIconSolidSharp, MountainCityIconThin as MountainCityIconThinSharp } from "../static/sharp/m.js";
import { MountainCityIconLight as MountainCityIconLightSharpDuotone, MountainCityIconRegular as MountainCityIconRegularSharpDuotone, MountainCityIconSolid as MountainCityIconSolidSharpDuotone, MountainCityIconThin as MountainCityIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MountainCityIconLightClassic,
    "regular": MountainCityIconRegularClassic,
    "solid": MountainCityIconSolidClassic,
    "thin": MountainCityIconThinClassic,
  },
  "duotone": {
    "default": MountainCityIconDefaultDuotone,
    "light": MountainCityIconLightDuotone,
    "regular": MountainCityIconRegularDuotone,
    "thin": MountainCityIconThinDuotone,
  },
  "sharp": {
    "light": MountainCityIconLightSharp,
    "regular": MountainCityIconRegularSharp,
    "solid": MountainCityIconSolidSharp,
    "thin": MountainCityIconThinSharp,
  },
  "sharp-duotone": {
    "light": MountainCityIconLightSharpDuotone,
    "regular": MountainCityIconRegularSharpDuotone,
    "solid": MountainCityIconSolidSharpDuotone,
    "thin": MountainCityIconThinSharpDuotone,
  },
};

export const MountainCityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
