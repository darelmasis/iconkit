import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltSquareLeftIconLight as ArrowAltSquareLeftIconLightClassic, ArrowAltSquareLeftIconRegular as ArrowAltSquareLeftIconRegularClassic, ArrowAltSquareLeftIconSolid as ArrowAltSquareLeftIconSolidClassic, ArrowAltSquareLeftIconThin as ArrowAltSquareLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowAltSquareLeftIconDefault as ArrowAltSquareLeftIconDefaultDuotone, ArrowAltSquareLeftIconLight as ArrowAltSquareLeftIconLightDuotone, ArrowAltSquareLeftIconRegular as ArrowAltSquareLeftIconRegularDuotone, ArrowAltSquareLeftIconThin as ArrowAltSquareLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltSquareLeftIconLight as ArrowAltSquareLeftIconLightSharp, ArrowAltSquareLeftIconRegular as ArrowAltSquareLeftIconRegularSharp, ArrowAltSquareLeftIconSolid as ArrowAltSquareLeftIconSolidSharp, ArrowAltSquareLeftIconThin as ArrowAltSquareLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltSquareLeftIconLight as ArrowAltSquareLeftIconLightSharpDuotone, ArrowAltSquareLeftIconRegular as ArrowAltSquareLeftIconRegularSharpDuotone, ArrowAltSquareLeftIconSolid as ArrowAltSquareLeftIconSolidSharpDuotone, ArrowAltSquareLeftIconThin as ArrowAltSquareLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltSquareLeftIconLightClassic,
    "regular": ArrowAltSquareLeftIconRegularClassic,
    "solid": ArrowAltSquareLeftIconSolidClassic,
    "thin": ArrowAltSquareLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltSquareLeftIconDefaultDuotone,
    "light": ArrowAltSquareLeftIconLightDuotone,
    "regular": ArrowAltSquareLeftIconRegularDuotone,
    "thin": ArrowAltSquareLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltSquareLeftIconLightSharp,
    "regular": ArrowAltSquareLeftIconRegularSharp,
    "solid": ArrowAltSquareLeftIconSolidSharp,
    "thin": ArrowAltSquareLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltSquareLeftIconLightSharpDuotone,
    "regular": ArrowAltSquareLeftIconRegularSharpDuotone,
    "solid": ArrowAltSquareLeftIconSolidSharpDuotone,
    "thin": ArrowAltSquareLeftIconThinSharpDuotone,
  },
};

export const ArrowAltSquareLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
