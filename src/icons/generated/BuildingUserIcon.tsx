import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingUserIconLight as BuildingUserIconLightClassic, BuildingUserIconRegular as BuildingUserIconRegularClassic, BuildingUserIconSolid as BuildingUserIconSolidClassic, BuildingUserIconThin as BuildingUserIconThinClassic } from "../static/classic/b.js";
import { BuildingUserIconDefault as BuildingUserIconDefaultDuotone, BuildingUserIconLight as BuildingUserIconLightDuotone, BuildingUserIconRegular as BuildingUserIconRegularDuotone, BuildingUserIconThin as BuildingUserIconThinDuotone } from "../static/duotone/b.js";
import { BuildingUserIconLight as BuildingUserIconLightSharp, BuildingUserIconRegular as BuildingUserIconRegularSharp, BuildingUserIconSolid as BuildingUserIconSolidSharp, BuildingUserIconThin as BuildingUserIconThinSharp } from "../static/sharp/b.js";
import { BuildingUserIconLight as BuildingUserIconLightSharpDuotone, BuildingUserIconRegular as BuildingUserIconRegularSharpDuotone, BuildingUserIconSolid as BuildingUserIconSolidSharpDuotone, BuildingUserIconThin as BuildingUserIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingUserIconLightClassic,
    "regular": BuildingUserIconRegularClassic,
    "solid": BuildingUserIconSolidClassic,
    "thin": BuildingUserIconThinClassic,
  },
  "duotone": {
    "default": BuildingUserIconDefaultDuotone,
    "light": BuildingUserIconLightDuotone,
    "regular": BuildingUserIconRegularDuotone,
    "thin": BuildingUserIconThinDuotone,
  },
  "sharp": {
    "light": BuildingUserIconLightSharp,
    "regular": BuildingUserIconRegularSharp,
    "solid": BuildingUserIconSolidSharp,
    "thin": BuildingUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingUserIconLightSharpDuotone,
    "regular": BuildingUserIconRegularSharpDuotone,
    "solid": BuildingUserIconSolidSharpDuotone,
    "thin": BuildingUserIconThinSharpDuotone,
  },
};

export const BuildingUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
