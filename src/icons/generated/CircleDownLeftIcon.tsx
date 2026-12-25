import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleDownLeftIconLight as CircleDownLeftIconLightClassic, CircleDownLeftIconRegular as CircleDownLeftIconRegularClassic, CircleDownLeftIconSolid as CircleDownLeftIconSolidClassic, CircleDownLeftIconThin as CircleDownLeftIconThinClassic } from "../static/classic/c.js";
import { CircleDownLeftIconDefault as CircleDownLeftIconDefaultDuotone, CircleDownLeftIconLight as CircleDownLeftIconLightDuotone, CircleDownLeftIconRegular as CircleDownLeftIconRegularDuotone, CircleDownLeftIconThin as CircleDownLeftIconThinDuotone } from "../static/duotone/c.js";
import { CircleDownLeftIconLight as CircleDownLeftIconLightSharp, CircleDownLeftIconRegular as CircleDownLeftIconRegularSharp, CircleDownLeftIconSolid as CircleDownLeftIconSolidSharp, CircleDownLeftIconThin as CircleDownLeftIconThinSharp } from "../static/sharp/c.js";
import { CircleDownLeftIconLight as CircleDownLeftIconLightSharpDuotone, CircleDownLeftIconRegular as CircleDownLeftIconRegularSharpDuotone, CircleDownLeftIconSolid as CircleDownLeftIconSolidSharpDuotone, CircleDownLeftIconThin as CircleDownLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleDownLeftIconLightClassic,
    "regular": CircleDownLeftIconRegularClassic,
    "solid": CircleDownLeftIconSolidClassic,
    "thin": CircleDownLeftIconThinClassic,
  },
  "duotone": {
    "default": CircleDownLeftIconDefaultDuotone,
    "light": CircleDownLeftIconLightDuotone,
    "regular": CircleDownLeftIconRegularDuotone,
    "thin": CircleDownLeftIconThinDuotone,
  },
  "sharp": {
    "light": CircleDownLeftIconLightSharp,
    "regular": CircleDownLeftIconRegularSharp,
    "solid": CircleDownLeftIconSolidSharp,
    "thin": CircleDownLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleDownLeftIconLightSharpDuotone,
    "regular": CircleDownLeftIconRegularSharpDuotone,
    "solid": CircleDownLeftIconSolidSharpDuotone,
    "thin": CircleDownLeftIconThinSharpDuotone,
  },
};

export const CircleDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
