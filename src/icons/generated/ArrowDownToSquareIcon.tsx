import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownToSquareIconLight as ArrowDownToSquareIconLightClassic, ArrowDownToSquareIconRegular as ArrowDownToSquareIconRegularClassic, ArrowDownToSquareIconSolid as ArrowDownToSquareIconSolidClassic, ArrowDownToSquareIconThin as ArrowDownToSquareIconThinClassic } from "../static/classic/a.js";
import { ArrowDownToSquareIconDefault as ArrowDownToSquareIconDefaultDuotone, ArrowDownToSquareIconLight as ArrowDownToSquareIconLightDuotone, ArrowDownToSquareIconRegular as ArrowDownToSquareIconRegularDuotone, ArrowDownToSquareIconThin as ArrowDownToSquareIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownToSquareIconLight as ArrowDownToSquareIconLightSharp, ArrowDownToSquareIconRegular as ArrowDownToSquareIconRegularSharp, ArrowDownToSquareIconSolid as ArrowDownToSquareIconSolidSharp, ArrowDownToSquareIconThin as ArrowDownToSquareIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownToSquareIconLight as ArrowDownToSquareIconLightSharpDuotone, ArrowDownToSquareIconRegular as ArrowDownToSquareIconRegularSharpDuotone, ArrowDownToSquareIconSolid as ArrowDownToSquareIconSolidSharpDuotone, ArrowDownToSquareIconThin as ArrowDownToSquareIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownToSquareIconLightClassic,
    "regular": ArrowDownToSquareIconRegularClassic,
    "solid": ArrowDownToSquareIconSolidClassic,
    "thin": ArrowDownToSquareIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownToSquareIconDefaultDuotone,
    "light": ArrowDownToSquareIconLightDuotone,
    "regular": ArrowDownToSquareIconRegularDuotone,
    "thin": ArrowDownToSquareIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownToSquareIconLightSharp,
    "regular": ArrowDownToSquareIconRegularSharp,
    "solid": ArrowDownToSquareIconSolidSharp,
    "thin": ArrowDownToSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownToSquareIconLightSharpDuotone,
    "regular": ArrowDownToSquareIconRegularSharpDuotone,
    "solid": ArrowDownToSquareIconSolidSharpDuotone,
    "thin": ArrowDownToSquareIconThinSharpDuotone,
  },
};

export const ArrowDownToSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
