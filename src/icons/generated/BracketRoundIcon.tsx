import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BracketRoundIconLight as BracketRoundIconLightClassic, BracketRoundIconRegular as BracketRoundIconRegularClassic, BracketRoundIconSolid as BracketRoundIconSolidClassic, BracketRoundIconThin as BracketRoundIconThinClassic } from "../static/classic/b.js";
import { BracketRoundIconLight as BracketRoundIconLightDuotone, BracketRoundIconRegular as BracketRoundIconRegularDuotone, BracketRoundIconThin as BracketRoundIconThinDuotone } from "../static/duotone/b.js";
import { BracketRoundIconLight as BracketRoundIconLightSharp, BracketRoundIconRegular as BracketRoundIconRegularSharp, BracketRoundIconSolid as BracketRoundIconSolidSharp, BracketRoundIconThin as BracketRoundIconThinSharp } from "../static/sharp/b.js";
import { BracketRoundIconLight as BracketRoundIconLightSharpDuotone, BracketRoundIconRegular as BracketRoundIconRegularSharpDuotone, BracketRoundIconThin as BracketRoundIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BracketRoundIconLightClassic,
    "regular": BracketRoundIconRegularClassic,
    "solid": BracketRoundIconSolidClassic,
    "thin": BracketRoundIconThinClassic,
  },
  "duotone": {
    "light": BracketRoundIconLightDuotone,
    "regular": BracketRoundIconRegularDuotone,
    "thin": BracketRoundIconThinDuotone,
  },
  "sharp": {
    "light": BracketRoundIconLightSharp,
    "regular": BracketRoundIconRegularSharp,
    "solid": BracketRoundIconSolidSharp,
    "thin": BracketRoundIconThinSharp,
  },
  "sharp-duotone": {
    "light": BracketRoundIconLightSharpDuotone,
    "regular": BracketRoundIconRegularSharpDuotone,
    "thin": BracketRoundIconThinSharpDuotone,
  },
};

export const BracketRoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
