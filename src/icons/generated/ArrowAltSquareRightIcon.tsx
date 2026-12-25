import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltSquareRightIconLight as ArrowAltSquareRightIconLightClassic, ArrowAltSquareRightIconRegular as ArrowAltSquareRightIconRegularClassic, ArrowAltSquareRightIconSolid as ArrowAltSquareRightIconSolidClassic, ArrowAltSquareRightIconThin as ArrowAltSquareRightIconThinClassic } from "../static/classic/a.js";
import { ArrowAltSquareRightIconDefault as ArrowAltSquareRightIconDefaultDuotone, ArrowAltSquareRightIconLight as ArrowAltSquareRightIconLightDuotone, ArrowAltSquareRightIconRegular as ArrowAltSquareRightIconRegularDuotone, ArrowAltSquareRightIconThin as ArrowAltSquareRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltSquareRightIconLight as ArrowAltSquareRightIconLightSharp, ArrowAltSquareRightIconRegular as ArrowAltSquareRightIconRegularSharp, ArrowAltSquareRightIconSolid as ArrowAltSquareRightIconSolidSharp, ArrowAltSquareRightIconThin as ArrowAltSquareRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltSquareRightIconLight as ArrowAltSquareRightIconLightSharpDuotone, ArrowAltSquareRightIconRegular as ArrowAltSquareRightIconRegularSharpDuotone, ArrowAltSquareRightIconSolid as ArrowAltSquareRightIconSolidSharpDuotone, ArrowAltSquareRightIconThin as ArrowAltSquareRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltSquareRightIconLightClassic,
    "regular": ArrowAltSquareRightIconRegularClassic,
    "solid": ArrowAltSquareRightIconSolidClassic,
    "thin": ArrowAltSquareRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltSquareRightIconDefaultDuotone,
    "light": ArrowAltSquareRightIconLightDuotone,
    "regular": ArrowAltSquareRightIconRegularDuotone,
    "thin": ArrowAltSquareRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltSquareRightIconLightSharp,
    "regular": ArrowAltSquareRightIconRegularSharp,
    "solid": ArrowAltSquareRightIconSolidSharp,
    "thin": ArrowAltSquareRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltSquareRightIconLightSharpDuotone,
    "regular": ArrowAltSquareRightIconRegularSharpDuotone,
    "solid": ArrowAltSquareRightIconSolidSharpDuotone,
    "thin": ArrowAltSquareRightIconThinSharpDuotone,
  },
};

export const ArrowAltSquareRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
