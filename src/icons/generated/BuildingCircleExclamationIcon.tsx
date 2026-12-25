import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingCircleExclamationIconLight as BuildingCircleExclamationIconLightClassic, BuildingCircleExclamationIconRegular as BuildingCircleExclamationIconRegularClassic, BuildingCircleExclamationIconSolid as BuildingCircleExclamationIconSolidClassic, BuildingCircleExclamationIconThin as BuildingCircleExclamationIconThinClassic } from "../static/classic/b.js";
import { BuildingCircleExclamationIconDefault as BuildingCircleExclamationIconDefaultDuotone, BuildingCircleExclamationIconLight as BuildingCircleExclamationIconLightDuotone, BuildingCircleExclamationIconRegular as BuildingCircleExclamationIconRegularDuotone, BuildingCircleExclamationIconThin as BuildingCircleExclamationIconThinDuotone } from "../static/duotone/b.js";
import { BuildingCircleExclamationIconLight as BuildingCircleExclamationIconLightSharp, BuildingCircleExclamationIconRegular as BuildingCircleExclamationIconRegularSharp, BuildingCircleExclamationIconSolid as BuildingCircleExclamationIconSolidSharp, BuildingCircleExclamationIconThin as BuildingCircleExclamationIconThinSharp } from "../static/sharp/b.js";
import { BuildingCircleExclamationIconLight as BuildingCircleExclamationIconLightSharpDuotone, BuildingCircleExclamationIconRegular as BuildingCircleExclamationIconRegularSharpDuotone, BuildingCircleExclamationIconSolid as BuildingCircleExclamationIconSolidSharpDuotone, BuildingCircleExclamationIconThin as BuildingCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingCircleExclamationIconLightClassic,
    "regular": BuildingCircleExclamationIconRegularClassic,
    "solid": BuildingCircleExclamationIconSolidClassic,
    "thin": BuildingCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": BuildingCircleExclamationIconDefaultDuotone,
    "light": BuildingCircleExclamationIconLightDuotone,
    "regular": BuildingCircleExclamationIconRegularDuotone,
    "thin": BuildingCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": BuildingCircleExclamationIconLightSharp,
    "regular": BuildingCircleExclamationIconRegularSharp,
    "solid": BuildingCircleExclamationIconSolidSharp,
    "thin": BuildingCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingCircleExclamationIconLightSharpDuotone,
    "regular": BuildingCircleExclamationIconRegularSharpDuotone,
    "solid": BuildingCircleExclamationIconSolidSharpDuotone,
    "thin": BuildingCircleExclamationIconThinSharpDuotone,
  },
};

export const BuildingCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
