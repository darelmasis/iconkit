import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleArrowUpRightIconLight as CircleArrowUpRightIconLightClassic, CircleArrowUpRightIconRegular as CircleArrowUpRightIconRegularClassic, CircleArrowUpRightIconSolid as CircleArrowUpRightIconSolidClassic, CircleArrowUpRightIconThin as CircleArrowUpRightIconThinClassic } from "../static/classic/c.js";
import { CircleArrowUpRightIconDefault as CircleArrowUpRightIconDefaultDuotone, CircleArrowUpRightIconLight as CircleArrowUpRightIconLightDuotone, CircleArrowUpRightIconRegular as CircleArrowUpRightIconRegularDuotone, CircleArrowUpRightIconThin as CircleArrowUpRightIconThinDuotone } from "../static/duotone/c.js";
import { CircleArrowUpRightIconLight as CircleArrowUpRightIconLightSharp, CircleArrowUpRightIconRegular as CircleArrowUpRightIconRegularSharp, CircleArrowUpRightIconSolid as CircleArrowUpRightIconSolidSharp, CircleArrowUpRightIconThin as CircleArrowUpRightIconThinSharp } from "../static/sharp/c.js";
import { CircleArrowUpRightIconLight as CircleArrowUpRightIconLightSharpDuotone, CircleArrowUpRightIconRegular as CircleArrowUpRightIconRegularSharpDuotone, CircleArrowUpRightIconSolid as CircleArrowUpRightIconSolidSharpDuotone, CircleArrowUpRightIconThin as CircleArrowUpRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleArrowUpRightIconLightClassic,
    "regular": CircleArrowUpRightIconRegularClassic,
    "solid": CircleArrowUpRightIconSolidClassic,
    "thin": CircleArrowUpRightIconThinClassic,
  },
  "duotone": {
    "default": CircleArrowUpRightIconDefaultDuotone,
    "light": CircleArrowUpRightIconLightDuotone,
    "regular": CircleArrowUpRightIconRegularDuotone,
    "thin": CircleArrowUpRightIconThinDuotone,
  },
  "sharp": {
    "light": CircleArrowUpRightIconLightSharp,
    "regular": CircleArrowUpRightIconRegularSharp,
    "solid": CircleArrowUpRightIconSolidSharp,
    "thin": CircleArrowUpRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleArrowUpRightIconLightSharpDuotone,
    "regular": CircleArrowUpRightIconRegularSharpDuotone,
    "solid": CircleArrowUpRightIconSolidSharpDuotone,
    "thin": CircleArrowUpRightIconThinSharpDuotone,
  },
};

export const CircleArrowUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
