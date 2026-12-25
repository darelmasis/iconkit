import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareFullIconLight as SquareFullIconLightClassic, SquareFullIconRegular as SquareFullIconRegularClassic, SquareFullIconSolid as SquareFullIconSolidClassic, SquareFullIconThin as SquareFullIconThinClassic } from "../static/classic/s.js";
import { SquareFullIconLight as SquareFullIconLightDuotone, SquareFullIconRegular as SquareFullIconRegularDuotone, SquareFullIconThin as SquareFullIconThinDuotone } from "../static/duotone/s.js";
import { SquareFullIconLight as SquareFullIconLightSharp, SquareFullIconRegular as SquareFullIconRegularSharp, SquareFullIconSolid as SquareFullIconSolidSharp, SquareFullIconThin as SquareFullIconThinSharp } from "../static/sharp/s.js";
import { SquareFullIconLight as SquareFullIconLightSharpDuotone, SquareFullIconRegular as SquareFullIconRegularSharpDuotone, SquareFullIconThin as SquareFullIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareFullIconLightClassic,
    "regular": SquareFullIconRegularClassic,
    "solid": SquareFullIconSolidClassic,
    "thin": SquareFullIconThinClassic,
  },
  "duotone": {
    "light": SquareFullIconLightDuotone,
    "regular": SquareFullIconRegularDuotone,
    "thin": SquareFullIconThinDuotone,
  },
  "sharp": {
    "light": SquareFullIconLightSharp,
    "regular": SquareFullIconRegularSharp,
    "solid": SquareFullIconSolidSharp,
    "thin": SquareFullIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareFullIconLightSharpDuotone,
    "regular": SquareFullIconRegularSharpDuotone,
    "thin": SquareFullIconThinSharpDuotone,
  },
};

export const SquareFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
