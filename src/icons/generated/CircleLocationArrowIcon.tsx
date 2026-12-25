import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleLocationArrowIconLight as CircleLocationArrowIconLightClassic, CircleLocationArrowIconRegular as CircleLocationArrowIconRegularClassic, CircleLocationArrowIconSolid as CircleLocationArrowIconSolidClassic, CircleLocationArrowIconThin as CircleLocationArrowIconThinClassic } from "../static/classic/c.js";
import { CircleLocationArrowIconDefault as CircleLocationArrowIconDefaultDuotone, CircleLocationArrowIconLight as CircleLocationArrowIconLightDuotone, CircleLocationArrowIconRegular as CircleLocationArrowIconRegularDuotone, CircleLocationArrowIconThin as CircleLocationArrowIconThinDuotone } from "../static/duotone/c.js";
import { CircleLocationArrowIconLight as CircleLocationArrowIconLightSharp, CircleLocationArrowIconRegular as CircleLocationArrowIconRegularSharp, CircleLocationArrowIconSolid as CircleLocationArrowIconSolidSharp, CircleLocationArrowIconThin as CircleLocationArrowIconThinSharp } from "../static/sharp/c.js";
import { CircleLocationArrowIconLight as CircleLocationArrowIconLightSharpDuotone, CircleLocationArrowIconRegular as CircleLocationArrowIconRegularSharpDuotone, CircleLocationArrowIconSolid as CircleLocationArrowIconSolidSharpDuotone, CircleLocationArrowIconThin as CircleLocationArrowIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleLocationArrowIconLightClassic,
    "regular": CircleLocationArrowIconRegularClassic,
    "solid": CircleLocationArrowIconSolidClassic,
    "thin": CircleLocationArrowIconThinClassic,
  },
  "duotone": {
    "default": CircleLocationArrowIconDefaultDuotone,
    "light": CircleLocationArrowIconLightDuotone,
    "regular": CircleLocationArrowIconRegularDuotone,
    "thin": CircleLocationArrowIconThinDuotone,
  },
  "sharp": {
    "light": CircleLocationArrowIconLightSharp,
    "regular": CircleLocationArrowIconRegularSharp,
    "solid": CircleLocationArrowIconSolidSharp,
    "thin": CircleLocationArrowIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleLocationArrowIconLightSharpDuotone,
    "regular": CircleLocationArrowIconRegularSharpDuotone,
    "solid": CircleLocationArrowIconSolidSharpDuotone,
    "thin": CircleLocationArrowIconThinSharpDuotone,
  },
};

export const CircleLocationArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
