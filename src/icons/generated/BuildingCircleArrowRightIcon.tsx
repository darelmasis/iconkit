import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuildingCircleArrowRightIconLight as BuildingCircleArrowRightIconLightClassic, BuildingCircleArrowRightIconRegular as BuildingCircleArrowRightIconRegularClassic, BuildingCircleArrowRightIconSolid as BuildingCircleArrowRightIconSolidClassic, BuildingCircleArrowRightIconThin as BuildingCircleArrowRightIconThinClassic } from "../static/classic/b.js";
import { BuildingCircleArrowRightIconDefault as BuildingCircleArrowRightIconDefaultDuotone, BuildingCircleArrowRightIconLight as BuildingCircleArrowRightIconLightDuotone, BuildingCircleArrowRightIconRegular as BuildingCircleArrowRightIconRegularDuotone, BuildingCircleArrowRightIconThin as BuildingCircleArrowRightIconThinDuotone } from "../static/duotone/b.js";
import { BuildingCircleArrowRightIconLight as BuildingCircleArrowRightIconLightSharp, BuildingCircleArrowRightIconRegular as BuildingCircleArrowRightIconRegularSharp, BuildingCircleArrowRightIconSolid as BuildingCircleArrowRightIconSolidSharp, BuildingCircleArrowRightIconThin as BuildingCircleArrowRightIconThinSharp } from "../static/sharp/b.js";
import { BuildingCircleArrowRightIconLight as BuildingCircleArrowRightIconLightSharpDuotone, BuildingCircleArrowRightIconRegular as BuildingCircleArrowRightIconRegularSharpDuotone, BuildingCircleArrowRightIconSolid as BuildingCircleArrowRightIconSolidSharpDuotone, BuildingCircleArrowRightIconThin as BuildingCircleArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuildingCircleArrowRightIconLightClassic,
    "regular": BuildingCircleArrowRightIconRegularClassic,
    "solid": BuildingCircleArrowRightIconSolidClassic,
    "thin": BuildingCircleArrowRightIconThinClassic,
  },
  "duotone": {
    "default": BuildingCircleArrowRightIconDefaultDuotone,
    "light": BuildingCircleArrowRightIconLightDuotone,
    "regular": BuildingCircleArrowRightIconRegularDuotone,
    "thin": BuildingCircleArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": BuildingCircleArrowRightIconLightSharp,
    "regular": BuildingCircleArrowRightIconRegularSharp,
    "solid": BuildingCircleArrowRightIconSolidSharp,
    "thin": BuildingCircleArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuildingCircleArrowRightIconLightSharpDuotone,
    "regular": BuildingCircleArrowRightIconRegularSharpDuotone,
    "solid": BuildingCircleArrowRightIconSolidSharpDuotone,
    "thin": BuildingCircleArrowRightIconThinSharpDuotone,
  },
};

export const BuildingCircleArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
