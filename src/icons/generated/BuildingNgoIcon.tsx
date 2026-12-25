import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingNgoIconLight as BuildingNgoIconLightClassic, BuildingNgoIconRegular as BuildingNgoIconRegularClassic, BuildingNgoIconSolid as BuildingNgoIconSolidClassic, BuildingNgoIconThin as BuildingNgoIconThinClassic } from "../static/classic/b.js";
import { BuildingNgoIconDefault as BuildingNgoIconDefaultDuotone, BuildingNgoIconLight as BuildingNgoIconLightDuotone, BuildingNgoIconRegular as BuildingNgoIconRegularDuotone, BuildingNgoIconThin as BuildingNgoIconThinDuotone } from "../static/duotone/b.js";
import { BuildingNgoIconLight as BuildingNgoIconLightSharp, BuildingNgoIconRegular as BuildingNgoIconRegularSharp, BuildingNgoIconSolid as BuildingNgoIconSolidSharp, BuildingNgoIconThin as BuildingNgoIconThinSharp } from "../static/sharp/b.js";
import { BuildingNgoIconLight as BuildingNgoIconLightSharpDuotone, BuildingNgoIconRegular as BuildingNgoIconRegularSharpDuotone, BuildingNgoIconSolid as BuildingNgoIconSolidSharpDuotone, BuildingNgoIconThin as BuildingNgoIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingNgoIconLightClassic,
    "regular": BuildingNgoIconRegularClassic,
    "solid": BuildingNgoIconSolidClassic,
    "thin": BuildingNgoIconThinClassic,
  },
  "duotone": {
    "default": BuildingNgoIconDefaultDuotone,
    "light": BuildingNgoIconLightDuotone,
    "regular": BuildingNgoIconRegularDuotone,
    "thin": BuildingNgoIconThinDuotone,
  },
  "sharp": {
    "light": BuildingNgoIconLightSharp,
    "regular": BuildingNgoIconRegularSharp,
    "solid": BuildingNgoIconSolidSharp,
    "thin": BuildingNgoIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingNgoIconLightSharpDuotone,
    "regular": BuildingNgoIconRegularSharpDuotone,
    "solid": BuildingNgoIconSolidSharpDuotone,
    "thin": BuildingNgoIconThinSharpDuotone,
  },
};

export const BuildingNgoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
