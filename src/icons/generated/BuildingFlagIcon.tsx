import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingFlagIconLight as BuildingFlagIconLightClassic, BuildingFlagIconRegular as BuildingFlagIconRegularClassic, BuildingFlagIconSolid as BuildingFlagIconSolidClassic, BuildingFlagIconThin as BuildingFlagIconThinClassic } from "../static/classic/b.js";
import { BuildingFlagIconDefault as BuildingFlagIconDefaultDuotone, BuildingFlagIconLight as BuildingFlagIconLightDuotone, BuildingFlagIconRegular as BuildingFlagIconRegularDuotone, BuildingFlagIconThin as BuildingFlagIconThinDuotone } from "../static/duotone/b.js";
import { BuildingFlagIconLight as BuildingFlagIconLightSharp, BuildingFlagIconRegular as BuildingFlagIconRegularSharp, BuildingFlagIconSolid as BuildingFlagIconSolidSharp, BuildingFlagIconThin as BuildingFlagIconThinSharp } from "../static/sharp/b.js";
import { BuildingFlagIconLight as BuildingFlagIconLightSharpDuotone, BuildingFlagIconRegular as BuildingFlagIconRegularSharpDuotone, BuildingFlagIconSolid as BuildingFlagIconSolidSharpDuotone, BuildingFlagIconThin as BuildingFlagIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingFlagIconLightClassic,
    "regular": BuildingFlagIconRegularClassic,
    "solid": BuildingFlagIconSolidClassic,
    "thin": BuildingFlagIconThinClassic,
  },
  "duotone": {
    "default": BuildingFlagIconDefaultDuotone,
    "light": BuildingFlagIconLightDuotone,
    "regular": BuildingFlagIconRegularDuotone,
    "thin": BuildingFlagIconThinDuotone,
  },
  "sharp": {
    "light": BuildingFlagIconLightSharp,
    "regular": BuildingFlagIconRegularSharp,
    "solid": BuildingFlagIconSolidSharp,
    "thin": BuildingFlagIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingFlagIconLightSharpDuotone,
    "regular": BuildingFlagIconRegularSharpDuotone,
    "solid": BuildingFlagIconSolidSharpDuotone,
    "thin": BuildingFlagIconThinSharpDuotone,
  },
};

export const BuildingFlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
