import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BracketCurlyRightIconLight as BracketCurlyRightIconLightClassic, BracketCurlyRightIconRegular as BracketCurlyRightIconRegularClassic, BracketCurlyRightIconSolid as BracketCurlyRightIconSolidClassic, BracketCurlyRightIconThin as BracketCurlyRightIconThinClassic } from "../static/classic/b.js";
import { BracketCurlyRightIconLight as BracketCurlyRightIconLightDuotone, BracketCurlyRightIconRegular as BracketCurlyRightIconRegularDuotone, BracketCurlyRightIconThin as BracketCurlyRightIconThinDuotone } from "../static/duotone/b.js";
import { BracketCurlyRightIconLight as BracketCurlyRightIconLightSharp, BracketCurlyRightIconRegular as BracketCurlyRightIconRegularSharp, BracketCurlyRightIconSolid as BracketCurlyRightIconSolidSharp, BracketCurlyRightIconThin as BracketCurlyRightIconThinSharp } from "../static/sharp/b.js";
import { BracketCurlyRightIconLight as BracketCurlyRightIconLightSharpDuotone, BracketCurlyRightIconRegular as BracketCurlyRightIconRegularSharpDuotone, BracketCurlyRightIconThin as BracketCurlyRightIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BracketCurlyRightIconLightClassic,
    "regular": BracketCurlyRightIconRegularClassic,
    "solid": BracketCurlyRightIconSolidClassic,
    "thin": BracketCurlyRightIconThinClassic,
  },
  "duotone": {
    "light": BracketCurlyRightIconLightDuotone,
    "regular": BracketCurlyRightIconRegularDuotone,
    "thin": BracketCurlyRightIconThinDuotone,
  },
  "sharp": {
    "light": BracketCurlyRightIconLightSharp,
    "regular": BracketCurlyRightIconRegularSharp,
    "solid": BracketCurlyRightIconSolidSharp,
    "thin": BracketCurlyRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": BracketCurlyRightIconLightSharpDuotone,
    "regular": BracketCurlyRightIconRegularSharpDuotone,
    "thin": BracketCurlyRightIconThinSharpDuotone,
  },
};

export const BracketCurlyRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
