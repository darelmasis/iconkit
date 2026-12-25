import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingMemoIconLight as BuildingMemoIconLightClassic, BuildingMemoIconRegular as BuildingMemoIconRegularClassic, BuildingMemoIconSolid as BuildingMemoIconSolidClassic, BuildingMemoIconThin as BuildingMemoIconThinClassic } from "../static/classic/b.js";
import { BuildingMemoIconDefault as BuildingMemoIconDefaultDuotone, BuildingMemoIconLight as BuildingMemoIconLightDuotone, BuildingMemoIconRegular as BuildingMemoIconRegularDuotone, BuildingMemoIconThin as BuildingMemoIconThinDuotone } from "../static/duotone/b.js";
import { BuildingMemoIconLight as BuildingMemoIconLightSharp, BuildingMemoIconRegular as BuildingMemoIconRegularSharp, BuildingMemoIconSolid as BuildingMemoIconSolidSharp, BuildingMemoIconThin as BuildingMemoIconThinSharp } from "../static/sharp/b.js";
import { BuildingMemoIconLight as BuildingMemoIconLightSharpDuotone, BuildingMemoIconRegular as BuildingMemoIconRegularSharpDuotone, BuildingMemoIconSolid as BuildingMemoIconSolidSharpDuotone, BuildingMemoIconThin as BuildingMemoIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingMemoIconLightClassic,
    "regular": BuildingMemoIconRegularClassic,
    "solid": BuildingMemoIconSolidClassic,
    "thin": BuildingMemoIconThinClassic,
  },
  "duotone": {
    "default": BuildingMemoIconDefaultDuotone,
    "light": BuildingMemoIconLightDuotone,
    "regular": BuildingMemoIconRegularDuotone,
    "thin": BuildingMemoIconThinDuotone,
  },
  "sharp": {
    "light": BuildingMemoIconLightSharp,
    "regular": BuildingMemoIconRegularSharp,
    "solid": BuildingMemoIconSolidSharp,
    "thin": BuildingMemoIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingMemoIconLightSharpDuotone,
    "regular": BuildingMemoIconRegularSharpDuotone,
    "solid": BuildingMemoIconSolidSharpDuotone,
    "thin": BuildingMemoIconThinSharpDuotone,
  },
};

export const BuildingMemoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
