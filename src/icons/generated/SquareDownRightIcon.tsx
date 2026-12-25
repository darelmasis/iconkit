import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareDownRightIconLight as SquareDownRightIconLightClassic, SquareDownRightIconRegular as SquareDownRightIconRegularClassic, SquareDownRightIconSolid as SquareDownRightIconSolidClassic, SquareDownRightIconThin as SquareDownRightIconThinClassic } from "../static/classic/s.js";
import { SquareDownRightIconDefault as SquareDownRightIconDefaultDuotone, SquareDownRightIconLight as SquareDownRightIconLightDuotone, SquareDownRightIconRegular as SquareDownRightIconRegularDuotone, SquareDownRightIconThin as SquareDownRightIconThinDuotone } from "../static/duotone/s.js";
import { SquareDownRightIconLight as SquareDownRightIconLightSharp, SquareDownRightIconRegular as SquareDownRightIconRegularSharp, SquareDownRightIconSolid as SquareDownRightIconSolidSharp, SquareDownRightIconThin as SquareDownRightIconThinSharp } from "../static/sharp/s.js";
import { SquareDownRightIconLight as SquareDownRightIconLightSharpDuotone, SquareDownRightIconRegular as SquareDownRightIconRegularSharpDuotone, SquareDownRightIconSolid as SquareDownRightIconSolidSharpDuotone, SquareDownRightIconThin as SquareDownRightIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareDownRightIconLightClassic,
    "regular": SquareDownRightIconRegularClassic,
    "solid": SquareDownRightIconSolidClassic,
    "thin": SquareDownRightIconThinClassic,
  },
  "duotone": {
    "default": SquareDownRightIconDefaultDuotone,
    "light": SquareDownRightIconLightDuotone,
    "regular": SquareDownRightIconRegularDuotone,
    "thin": SquareDownRightIconThinDuotone,
  },
  "sharp": {
    "light": SquareDownRightIconLightSharp,
    "regular": SquareDownRightIconRegularSharp,
    "solid": SquareDownRightIconSolidSharp,
    "thin": SquareDownRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareDownRightIconLightSharpDuotone,
    "regular": SquareDownRightIconRegularSharpDuotone,
    "solid": SquareDownRightIconSolidSharpDuotone,
    "thin": SquareDownRightIconThinSharpDuotone,
  },
};

export const SquareDownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
