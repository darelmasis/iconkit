import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BracketRoundRightIconLight as BracketRoundRightIconLightClassic, BracketRoundRightIconRegular as BracketRoundRightIconRegularClassic, BracketRoundRightIconSolid as BracketRoundRightIconSolidClassic, BracketRoundRightIconThin as BracketRoundRightIconThinClassic } from "../static/classic/b.js";
import { BracketRoundRightIconLight as BracketRoundRightIconLightDuotone, BracketRoundRightIconRegular as BracketRoundRightIconRegularDuotone, BracketRoundRightIconThin as BracketRoundRightIconThinDuotone } from "../static/duotone/b.js";
import { BracketRoundRightIconLight as BracketRoundRightIconLightSharp, BracketRoundRightIconRegular as BracketRoundRightIconRegularSharp, BracketRoundRightIconSolid as BracketRoundRightIconSolidSharp, BracketRoundRightIconThin as BracketRoundRightIconThinSharp } from "../static/sharp/b.js";
import { BracketRoundRightIconLight as BracketRoundRightIconLightSharpDuotone, BracketRoundRightIconRegular as BracketRoundRightIconRegularSharpDuotone, BracketRoundRightIconThin as BracketRoundRightIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BracketRoundRightIconLightClassic,
    "regular": BracketRoundRightIconRegularClassic,
    "solid": BracketRoundRightIconSolidClassic,
    "thin": BracketRoundRightIconThinClassic,
  },
  "duotone": {
    "light": BracketRoundRightIconLightDuotone,
    "regular": BracketRoundRightIconRegularDuotone,
    "thin": BracketRoundRightIconThinDuotone,
  },
  "sharp": {
    "light": BracketRoundRightIconLightSharp,
    "regular": BracketRoundRightIconRegularSharp,
    "solid": BracketRoundRightIconSolidSharp,
    "thin": BracketRoundRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": BracketRoundRightIconLightSharpDuotone,
    "regular": BracketRoundRightIconRegularSharpDuotone,
    "thin": BracketRoundRightIconThinSharpDuotone,
  },
};

export const BracketRoundRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
