import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BracketSquareRightIconLight as BracketSquareRightIconLightClassic, BracketSquareRightIconRegular as BracketSquareRightIconRegularClassic, BracketSquareRightIconSolid as BracketSquareRightIconSolidClassic, BracketSquareRightIconThin as BracketSquareRightIconThinClassic } from "../static/classic/b.js";
import { BracketSquareRightIconLight as BracketSquareRightIconLightDuotone, BracketSquareRightIconRegular as BracketSquareRightIconRegularDuotone, BracketSquareRightIconThin as BracketSquareRightIconThinDuotone } from "../static/duotone/b.js";
import { BracketSquareRightIconLight as BracketSquareRightIconLightSharp, BracketSquareRightIconRegular as BracketSquareRightIconRegularSharp, BracketSquareRightIconSolid as BracketSquareRightIconSolidSharp, BracketSquareRightIconThin as BracketSquareRightIconThinSharp } from "../static/sharp/b.js";
import { BracketSquareRightIconLight as BracketSquareRightIconLightSharpDuotone, BracketSquareRightIconRegular as BracketSquareRightIconRegularSharpDuotone, BracketSquareRightIconThin as BracketSquareRightIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BracketSquareRightIconLightClassic,
    "regular": BracketSquareRightIconRegularClassic,
    "solid": BracketSquareRightIconSolidClassic,
    "thin": BracketSquareRightIconThinClassic,
  },
  "duotone": {
    "light": BracketSquareRightIconLightDuotone,
    "regular": BracketSquareRightIconRegularDuotone,
    "thin": BracketSquareRightIconThinDuotone,
  },
  "sharp": {
    "light": BracketSquareRightIconLightSharp,
    "regular": BracketSquareRightIconRegularSharp,
    "solid": BracketSquareRightIconSolidSharp,
    "thin": BracketSquareRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": BracketSquareRightIconLightSharpDuotone,
    "regular": BracketSquareRightIconRegularSharpDuotone,
    "thin": BracketSquareRightIconThinSharpDuotone,
  },
};

export const BracketSquareRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
