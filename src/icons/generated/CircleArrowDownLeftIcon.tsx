import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleArrowDownLeftIconLight as CircleArrowDownLeftIconLightClassic, CircleArrowDownLeftIconRegular as CircleArrowDownLeftIconRegularClassic, CircleArrowDownLeftIconSolid as CircleArrowDownLeftIconSolidClassic, CircleArrowDownLeftIconThin as CircleArrowDownLeftIconThinClassic } from "../static/classic/c.js";
import { CircleArrowDownLeftIconDefault as CircleArrowDownLeftIconDefaultDuotone, CircleArrowDownLeftIconLight as CircleArrowDownLeftIconLightDuotone, CircleArrowDownLeftIconRegular as CircleArrowDownLeftIconRegularDuotone, CircleArrowDownLeftIconThin as CircleArrowDownLeftIconThinDuotone } from "../static/duotone/c.js";
import { CircleArrowDownLeftIconLight as CircleArrowDownLeftIconLightSharp, CircleArrowDownLeftIconRegular as CircleArrowDownLeftIconRegularSharp, CircleArrowDownLeftIconSolid as CircleArrowDownLeftIconSolidSharp, CircleArrowDownLeftIconThin as CircleArrowDownLeftIconThinSharp } from "../static/sharp/c.js";
import { CircleArrowDownLeftIconLight as CircleArrowDownLeftIconLightSharpDuotone, CircleArrowDownLeftIconRegular as CircleArrowDownLeftIconRegularSharpDuotone, CircleArrowDownLeftIconSolid as CircleArrowDownLeftIconSolidSharpDuotone, CircleArrowDownLeftIconThin as CircleArrowDownLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleArrowDownLeftIconLightClassic,
    "regular": CircleArrowDownLeftIconRegularClassic,
    "solid": CircleArrowDownLeftIconSolidClassic,
    "thin": CircleArrowDownLeftIconThinClassic,
  },
  "duotone": {
    "default": CircleArrowDownLeftIconDefaultDuotone,
    "light": CircleArrowDownLeftIconLightDuotone,
    "regular": CircleArrowDownLeftIconRegularDuotone,
    "thin": CircleArrowDownLeftIconThinDuotone,
  },
  "sharp": {
    "light": CircleArrowDownLeftIconLightSharp,
    "regular": CircleArrowDownLeftIconRegularSharp,
    "solid": CircleArrowDownLeftIconSolidSharp,
    "thin": CircleArrowDownLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleArrowDownLeftIconLightSharpDuotone,
    "regular": CircleArrowDownLeftIconRegularSharpDuotone,
    "solid": CircleArrowDownLeftIconSolidSharpDuotone,
    "thin": CircleArrowDownLeftIconThinSharpDuotone,
  },
};

export const CircleArrowDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
