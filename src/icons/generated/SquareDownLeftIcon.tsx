import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareDownLeftIconLight as SquareDownLeftIconLightClassic, SquareDownLeftIconRegular as SquareDownLeftIconRegularClassic, SquareDownLeftIconSolid as SquareDownLeftIconSolidClassic, SquareDownLeftIconThin as SquareDownLeftIconThinClassic } from "../static/classic/s.js";
import { SquareDownLeftIconDefault as SquareDownLeftIconDefaultDuotone, SquareDownLeftIconLight as SquareDownLeftIconLightDuotone, SquareDownLeftIconRegular as SquareDownLeftIconRegularDuotone, SquareDownLeftIconThin as SquareDownLeftIconThinDuotone } from "../static/duotone/s.js";
import { SquareDownLeftIconLight as SquareDownLeftIconLightSharp, SquareDownLeftIconRegular as SquareDownLeftIconRegularSharp, SquareDownLeftIconSolid as SquareDownLeftIconSolidSharp, SquareDownLeftIconThin as SquareDownLeftIconThinSharp } from "../static/sharp/s.js";
import { SquareDownLeftIconLight as SquareDownLeftIconLightSharpDuotone, SquareDownLeftIconRegular as SquareDownLeftIconRegularSharpDuotone, SquareDownLeftIconSolid as SquareDownLeftIconSolidSharpDuotone, SquareDownLeftIconThin as SquareDownLeftIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareDownLeftIconLightClassic,
    "regular": SquareDownLeftIconRegularClassic,
    "solid": SquareDownLeftIconSolidClassic,
    "thin": SquareDownLeftIconThinClassic,
  },
  "duotone": {
    "default": SquareDownLeftIconDefaultDuotone,
    "light": SquareDownLeftIconLightDuotone,
    "regular": SquareDownLeftIconRegularDuotone,
    "thin": SquareDownLeftIconThinDuotone,
  },
  "sharp": {
    "light": SquareDownLeftIconLightSharp,
    "regular": SquareDownLeftIconRegularSharp,
    "solid": SquareDownLeftIconSolidSharp,
    "thin": SquareDownLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareDownLeftIconLightSharpDuotone,
    "regular": SquareDownLeftIconRegularSharpDuotone,
    "solid": SquareDownLeftIconSolidSharpDuotone,
    "thin": SquareDownLeftIconThinSharpDuotone,
  },
};

export const SquareDownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
