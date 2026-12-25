import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltSquareDownIconLight as ArrowAltSquareDownIconLightClassic, ArrowAltSquareDownIconRegular as ArrowAltSquareDownIconRegularClassic, ArrowAltSquareDownIconSolid as ArrowAltSquareDownIconSolidClassic, ArrowAltSquareDownIconThin as ArrowAltSquareDownIconThinClassic } from "../static/classic/a.js";
import { ArrowAltSquareDownIconDefault as ArrowAltSquareDownIconDefaultDuotone, ArrowAltSquareDownIconLight as ArrowAltSquareDownIconLightDuotone, ArrowAltSquareDownIconRegular as ArrowAltSquareDownIconRegularDuotone, ArrowAltSquareDownIconThin as ArrowAltSquareDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltSquareDownIconLight as ArrowAltSquareDownIconLightSharp, ArrowAltSquareDownIconRegular as ArrowAltSquareDownIconRegularSharp, ArrowAltSquareDownIconSolid as ArrowAltSquareDownIconSolidSharp, ArrowAltSquareDownIconThin as ArrowAltSquareDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltSquareDownIconLight as ArrowAltSquareDownIconLightSharpDuotone, ArrowAltSquareDownIconRegular as ArrowAltSquareDownIconRegularSharpDuotone, ArrowAltSquareDownIconSolid as ArrowAltSquareDownIconSolidSharpDuotone, ArrowAltSquareDownIconThin as ArrowAltSquareDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltSquareDownIconLightClassic,
    "regular": ArrowAltSquareDownIconRegularClassic,
    "solid": ArrowAltSquareDownIconSolidClassic,
    "thin": ArrowAltSquareDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltSquareDownIconDefaultDuotone,
    "light": ArrowAltSquareDownIconLightDuotone,
    "regular": ArrowAltSquareDownIconRegularDuotone,
    "thin": ArrowAltSquareDownIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltSquareDownIconLightSharp,
    "regular": ArrowAltSquareDownIconRegularSharp,
    "solid": ArrowAltSquareDownIconSolidSharp,
    "thin": ArrowAltSquareDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltSquareDownIconLightSharpDuotone,
    "regular": ArrowAltSquareDownIconRegularSharpDuotone,
    "solid": ArrowAltSquareDownIconSolidSharpDuotone,
    "thin": ArrowAltSquareDownIconThinSharpDuotone,
  },
};

export const ArrowAltSquareDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
