import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareArrowDownLeftIconLight as SquareArrowDownLeftIconLightClassic, SquareArrowDownLeftIconRegular as SquareArrowDownLeftIconRegularClassic, SquareArrowDownLeftIconSolid as SquareArrowDownLeftIconSolidClassic, SquareArrowDownLeftIconThin as SquareArrowDownLeftIconThinClassic } from "../static/classic/s.js";
import { SquareArrowDownLeftIconDefault as SquareArrowDownLeftIconDefaultDuotone, SquareArrowDownLeftIconLight as SquareArrowDownLeftIconLightDuotone, SquareArrowDownLeftIconRegular as SquareArrowDownLeftIconRegularDuotone, SquareArrowDownLeftIconThin as SquareArrowDownLeftIconThinDuotone } from "../static/duotone/s.js";
import { SquareArrowDownLeftIconLight as SquareArrowDownLeftIconLightSharp, SquareArrowDownLeftIconRegular as SquareArrowDownLeftIconRegularSharp, SquareArrowDownLeftIconSolid as SquareArrowDownLeftIconSolidSharp, SquareArrowDownLeftIconThin as SquareArrowDownLeftIconThinSharp } from "../static/sharp/s.js";
import { SquareArrowDownLeftIconLight as SquareArrowDownLeftIconLightSharpDuotone, SquareArrowDownLeftIconRegular as SquareArrowDownLeftIconRegularSharpDuotone, SquareArrowDownLeftIconSolid as SquareArrowDownLeftIconSolidSharpDuotone, SquareArrowDownLeftIconThin as SquareArrowDownLeftIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareArrowDownLeftIconLightClassic,
    "regular": SquareArrowDownLeftIconRegularClassic,
    "solid": SquareArrowDownLeftIconSolidClassic,
    "thin": SquareArrowDownLeftIconThinClassic,
  },
  "duotone": {
    "default": SquareArrowDownLeftIconDefaultDuotone,
    "light": SquareArrowDownLeftIconLightDuotone,
    "regular": SquareArrowDownLeftIconRegularDuotone,
    "thin": SquareArrowDownLeftIconThinDuotone,
  },
  "sharp": {
    "light": SquareArrowDownLeftIconLightSharp,
    "regular": SquareArrowDownLeftIconRegularSharp,
    "solid": SquareArrowDownLeftIconSolidSharp,
    "thin": SquareArrowDownLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareArrowDownLeftIconLightSharpDuotone,
    "regular": SquareArrowDownLeftIconRegularSharpDuotone,
    "solid": SquareArrowDownLeftIconSolidSharpDuotone,
    "thin": SquareArrowDownLeftIconThinSharpDuotone,
  },
};

export const SquareArrowDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
