import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltSquareUpIconLight as ArrowAltSquareUpIconLightClassic, ArrowAltSquareUpIconRegular as ArrowAltSquareUpIconRegularClassic, ArrowAltSquareUpIconSolid as ArrowAltSquareUpIconSolidClassic, ArrowAltSquareUpIconThin as ArrowAltSquareUpIconThinClassic } from "../static/classic/a.js";
import { ArrowAltSquareUpIconDefault as ArrowAltSquareUpIconDefaultDuotone, ArrowAltSquareUpIconLight as ArrowAltSquareUpIconLightDuotone, ArrowAltSquareUpIconRegular as ArrowAltSquareUpIconRegularDuotone, ArrowAltSquareUpIconThin as ArrowAltSquareUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltSquareUpIconLight as ArrowAltSquareUpIconLightSharp, ArrowAltSquareUpIconRegular as ArrowAltSquareUpIconRegularSharp, ArrowAltSquareUpIconSolid as ArrowAltSquareUpIconSolidSharp, ArrowAltSquareUpIconThin as ArrowAltSquareUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltSquareUpIconLight as ArrowAltSquareUpIconLightSharpDuotone, ArrowAltSquareUpIconRegular as ArrowAltSquareUpIconRegularSharpDuotone, ArrowAltSquareUpIconSolid as ArrowAltSquareUpIconSolidSharpDuotone, ArrowAltSquareUpIconThin as ArrowAltSquareUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltSquareUpIconLightClassic,
    "regular": ArrowAltSquareUpIconRegularClassic,
    "solid": ArrowAltSquareUpIconSolidClassic,
    "thin": ArrowAltSquareUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltSquareUpIconDefaultDuotone,
    "light": ArrowAltSquareUpIconLightDuotone,
    "regular": ArrowAltSquareUpIconRegularDuotone,
    "thin": ArrowAltSquareUpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltSquareUpIconLightSharp,
    "regular": ArrowAltSquareUpIconRegularSharp,
    "solid": ArrowAltSquareUpIconSolidSharp,
    "thin": ArrowAltSquareUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltSquareUpIconLightSharpDuotone,
    "regular": ArrowAltSquareUpIconRegularSharpDuotone,
    "solid": ArrowAltSquareUpIconSolidSharpDuotone,
    "thin": ArrowAltSquareUpIconThinSharpDuotone,
  },
};

export const ArrowAltSquareUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
