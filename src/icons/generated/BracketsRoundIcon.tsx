import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BracketsRoundIconLight as BracketsRoundIconLightClassic, BracketsRoundIconRegular as BracketsRoundIconRegularClassic, BracketsRoundIconSolid as BracketsRoundIconSolidClassic, BracketsRoundIconThin as BracketsRoundIconThinClassic } from "../static/classic/b.js";
import { BracketsRoundIconDefault as BracketsRoundIconDefaultDuotone, BracketsRoundIconLight as BracketsRoundIconLightDuotone, BracketsRoundIconRegular as BracketsRoundIconRegularDuotone, BracketsRoundIconThin as BracketsRoundIconThinDuotone } from "../static/duotone/b.js";
import { BracketsRoundIconLight as BracketsRoundIconLightSharp, BracketsRoundIconRegular as BracketsRoundIconRegularSharp, BracketsRoundIconSolid as BracketsRoundIconSolidSharp, BracketsRoundIconThin as BracketsRoundIconThinSharp } from "../static/sharp/b.js";
import { BracketsRoundIconLight as BracketsRoundIconLightSharpDuotone, BracketsRoundIconRegular as BracketsRoundIconRegularSharpDuotone, BracketsRoundIconSolid as BracketsRoundIconSolidSharpDuotone, BracketsRoundIconThin as BracketsRoundIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BracketsRoundIconLightClassic,
    "regular": BracketsRoundIconRegularClassic,
    "solid": BracketsRoundIconSolidClassic,
    "thin": BracketsRoundIconThinClassic,
  },
  "duotone": {
    "default": BracketsRoundIconDefaultDuotone,
    "light": BracketsRoundIconLightDuotone,
    "regular": BracketsRoundIconRegularDuotone,
    "thin": BracketsRoundIconThinDuotone,
  },
  "sharp": {
    "light": BracketsRoundIconLightSharp,
    "regular": BracketsRoundIconRegularSharp,
    "solid": BracketsRoundIconSolidSharp,
    "thin": BracketsRoundIconThinSharp,
  },
  "sharp-duotone": {
    "light": BracketsRoundIconLightSharpDuotone,
    "regular": BracketsRoundIconRegularSharpDuotone,
    "solid": BracketsRoundIconSolidSharpDuotone,
    "thin": BracketsRoundIconThinSharpDuotone,
  },
};

export const BracketsRoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
