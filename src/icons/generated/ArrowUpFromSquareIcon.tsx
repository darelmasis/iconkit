import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpFromSquareIconLight as ArrowUpFromSquareIconLightClassic, ArrowUpFromSquareIconRegular as ArrowUpFromSquareIconRegularClassic, ArrowUpFromSquareIconSolid as ArrowUpFromSquareIconSolidClassic, ArrowUpFromSquareIconThin as ArrowUpFromSquareIconThinClassic } from "../static/classic/a.js";
import { ArrowUpFromSquareIconDefault as ArrowUpFromSquareIconDefaultDuotone, ArrowUpFromSquareIconLight as ArrowUpFromSquareIconLightDuotone, ArrowUpFromSquareIconRegular as ArrowUpFromSquareIconRegularDuotone, ArrowUpFromSquareIconThin as ArrowUpFromSquareIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpFromSquareIconLight as ArrowUpFromSquareIconLightSharp, ArrowUpFromSquareIconRegular as ArrowUpFromSquareIconRegularSharp, ArrowUpFromSquareIconSolid as ArrowUpFromSquareIconSolidSharp, ArrowUpFromSquareIconThin as ArrowUpFromSquareIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpFromSquareIconLight as ArrowUpFromSquareIconLightSharpDuotone, ArrowUpFromSquareIconRegular as ArrowUpFromSquareIconRegularSharpDuotone, ArrowUpFromSquareIconSolid as ArrowUpFromSquareIconSolidSharpDuotone, ArrowUpFromSquareIconThin as ArrowUpFromSquareIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpFromSquareIconLightClassic,
    "regular": ArrowUpFromSquareIconRegularClassic,
    "solid": ArrowUpFromSquareIconSolidClassic,
    "thin": ArrowUpFromSquareIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpFromSquareIconDefaultDuotone,
    "light": ArrowUpFromSquareIconLightDuotone,
    "regular": ArrowUpFromSquareIconRegularDuotone,
    "thin": ArrowUpFromSquareIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpFromSquareIconLightSharp,
    "regular": ArrowUpFromSquareIconRegularSharp,
    "solid": ArrowUpFromSquareIconSolidSharp,
    "thin": ArrowUpFromSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpFromSquareIconLightSharpDuotone,
    "regular": ArrowUpFromSquareIconRegularSharpDuotone,
    "solid": ArrowUpFromSquareIconSolidSharpDuotone,
    "thin": ArrowUpFromSquareIconThinSharpDuotone,
  },
};

export const ArrowUpFromSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
