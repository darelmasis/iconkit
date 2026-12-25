import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareArrowDownRightIconLight as SquareArrowDownRightIconLightClassic, SquareArrowDownRightIconRegular as SquareArrowDownRightIconRegularClassic, SquareArrowDownRightIconSolid as SquareArrowDownRightIconSolidClassic, SquareArrowDownRightIconThin as SquareArrowDownRightIconThinClassic } from "../static/classic/s.js";
import { SquareArrowDownRightIconDefault as SquareArrowDownRightIconDefaultDuotone, SquareArrowDownRightIconLight as SquareArrowDownRightIconLightDuotone, SquareArrowDownRightIconRegular as SquareArrowDownRightIconRegularDuotone, SquareArrowDownRightIconThin as SquareArrowDownRightIconThinDuotone } from "../static/duotone/s.js";
import { SquareArrowDownRightIconLight as SquareArrowDownRightIconLightSharp, SquareArrowDownRightIconRegular as SquareArrowDownRightIconRegularSharp, SquareArrowDownRightIconSolid as SquareArrowDownRightIconSolidSharp, SquareArrowDownRightIconThin as SquareArrowDownRightIconThinSharp } from "../static/sharp/s.js";
import { SquareArrowDownRightIconLight as SquareArrowDownRightIconLightSharpDuotone, SquareArrowDownRightIconRegular as SquareArrowDownRightIconRegularSharpDuotone, SquareArrowDownRightIconSolid as SquareArrowDownRightIconSolidSharpDuotone, SquareArrowDownRightIconThin as SquareArrowDownRightIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareArrowDownRightIconLightClassic,
    "regular": SquareArrowDownRightIconRegularClassic,
    "solid": SquareArrowDownRightIconSolidClassic,
    "thin": SquareArrowDownRightIconThinClassic,
  },
  "duotone": {
    "default": SquareArrowDownRightIconDefaultDuotone,
    "light": SquareArrowDownRightIconLightDuotone,
    "regular": SquareArrowDownRightIconRegularDuotone,
    "thin": SquareArrowDownRightIconThinDuotone,
  },
  "sharp": {
    "light": SquareArrowDownRightIconLightSharp,
    "regular": SquareArrowDownRightIconRegularSharp,
    "solid": SquareArrowDownRightIconSolidSharp,
    "thin": SquareArrowDownRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareArrowDownRightIconLightSharpDuotone,
    "regular": SquareArrowDownRightIconRegularSharpDuotone,
    "solid": SquareArrowDownRightIconSolidSharpDuotone,
    "thin": SquareArrowDownRightIconThinSharpDuotone,
  },
};

export const SquareArrowDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
