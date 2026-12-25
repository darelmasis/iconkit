import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingWheatIconLight as BuildingWheatIconLightClassic, BuildingWheatIconRegular as BuildingWheatIconRegularClassic, BuildingWheatIconSolid as BuildingWheatIconSolidClassic, BuildingWheatIconThin as BuildingWheatIconThinClassic } from "../static/classic/b.js";
import { BuildingWheatIconDefault as BuildingWheatIconDefaultDuotone, BuildingWheatIconLight as BuildingWheatIconLightDuotone, BuildingWheatIconRegular as BuildingWheatIconRegularDuotone, BuildingWheatIconThin as BuildingWheatIconThinDuotone } from "../static/duotone/b.js";
import { BuildingWheatIconLight as BuildingWheatIconLightSharp, BuildingWheatIconRegular as BuildingWheatIconRegularSharp, BuildingWheatIconSolid as BuildingWheatIconSolidSharp, BuildingWheatIconThin as BuildingWheatIconThinSharp } from "../static/sharp/b.js";
import { BuildingWheatIconLight as BuildingWheatIconLightSharpDuotone, BuildingWheatIconRegular as BuildingWheatIconRegularSharpDuotone, BuildingWheatIconSolid as BuildingWheatIconSolidSharpDuotone, BuildingWheatIconThin as BuildingWheatIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingWheatIconLightClassic,
    "regular": BuildingWheatIconRegularClassic,
    "solid": BuildingWheatIconSolidClassic,
    "thin": BuildingWheatIconThinClassic,
  },
  "duotone": {
    "default": BuildingWheatIconDefaultDuotone,
    "light": BuildingWheatIconLightDuotone,
    "regular": BuildingWheatIconRegularDuotone,
    "thin": BuildingWheatIconThinDuotone,
  },
  "sharp": {
    "light": BuildingWheatIconLightSharp,
    "regular": BuildingWheatIconRegularSharp,
    "solid": BuildingWheatIconSolidSharp,
    "thin": BuildingWheatIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingWheatIconLightSharpDuotone,
    "regular": BuildingWheatIconRegularSharpDuotone,
    "solid": BuildingWheatIconSolidSharpDuotone,
    "thin": BuildingWheatIconThinSharpDuotone,
  },
};

export const BuildingWheatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
