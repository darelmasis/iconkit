import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleArrowDownRightIconLight as CircleArrowDownRightIconLightClassic, CircleArrowDownRightIconRegular as CircleArrowDownRightIconRegularClassic, CircleArrowDownRightIconSolid as CircleArrowDownRightIconSolidClassic, CircleArrowDownRightIconThin as CircleArrowDownRightIconThinClassic } from "../static/classic/c.js";
import { CircleArrowDownRightIconDefault as CircleArrowDownRightIconDefaultDuotone, CircleArrowDownRightIconLight as CircleArrowDownRightIconLightDuotone, CircleArrowDownRightIconRegular as CircleArrowDownRightIconRegularDuotone, CircleArrowDownRightIconThin as CircleArrowDownRightIconThinDuotone } from "../static/duotone/c.js";
import { CircleArrowDownRightIconLight as CircleArrowDownRightIconLightSharp, CircleArrowDownRightIconRegular as CircleArrowDownRightIconRegularSharp, CircleArrowDownRightIconSolid as CircleArrowDownRightIconSolidSharp, CircleArrowDownRightIconThin as CircleArrowDownRightIconThinSharp } from "../static/sharp/c.js";
import { CircleArrowDownRightIconLight as CircleArrowDownRightIconLightSharpDuotone, CircleArrowDownRightIconRegular as CircleArrowDownRightIconRegularSharpDuotone, CircleArrowDownRightIconSolid as CircleArrowDownRightIconSolidSharpDuotone, CircleArrowDownRightIconThin as CircleArrowDownRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleArrowDownRightIconLightClassic,
    "regular": CircleArrowDownRightIconRegularClassic,
    "solid": CircleArrowDownRightIconSolidClassic,
    "thin": CircleArrowDownRightIconThinClassic,
  },
  "duotone": {
    "default": CircleArrowDownRightIconDefaultDuotone,
    "light": CircleArrowDownRightIconLightDuotone,
    "regular": CircleArrowDownRightIconRegularDuotone,
    "thin": CircleArrowDownRightIconThinDuotone,
  },
  "sharp": {
    "light": CircleArrowDownRightIconLightSharp,
    "regular": CircleArrowDownRightIconRegularSharp,
    "solid": CircleArrowDownRightIconSolidSharp,
    "thin": CircleArrowDownRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleArrowDownRightIconLightSharpDuotone,
    "regular": CircleArrowDownRightIconRegularSharpDuotone,
    "solid": CircleArrowDownRightIconSolidSharpDuotone,
    "thin": CircleArrowDownRightIconThinSharpDuotone,
  },
};

export const CircleArrowDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
