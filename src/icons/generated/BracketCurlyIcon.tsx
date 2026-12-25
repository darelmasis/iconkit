import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BracketCurlyIconLight as BracketCurlyIconLightClassic, BracketCurlyIconRegular as BracketCurlyIconRegularClassic, BracketCurlyIconSolid as BracketCurlyIconSolidClassic, BracketCurlyIconThin as BracketCurlyIconThinClassic } from "../static/classic/b.js";
import { BracketCurlyIconLight as BracketCurlyIconLightDuotone, BracketCurlyIconRegular as BracketCurlyIconRegularDuotone, BracketCurlyIconThin as BracketCurlyIconThinDuotone } from "../static/duotone/b.js";
import { BracketCurlyIconLight as BracketCurlyIconLightSharp, BracketCurlyIconRegular as BracketCurlyIconRegularSharp, BracketCurlyIconSolid as BracketCurlyIconSolidSharp, BracketCurlyIconThin as BracketCurlyIconThinSharp } from "../static/sharp/b.js";
import { BracketCurlyIconLight as BracketCurlyIconLightSharpDuotone, BracketCurlyIconRegular as BracketCurlyIconRegularSharpDuotone, BracketCurlyIconThin as BracketCurlyIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BracketCurlyIconLightClassic,
    "regular": BracketCurlyIconRegularClassic,
    "solid": BracketCurlyIconSolidClassic,
    "thin": BracketCurlyIconThinClassic,
  },
  "duotone": {
    "light": BracketCurlyIconLightDuotone,
    "regular": BracketCurlyIconRegularDuotone,
    "thin": BracketCurlyIconThinDuotone,
  },
  "sharp": {
    "light": BracketCurlyIconLightSharp,
    "regular": BracketCurlyIconRegularSharp,
    "solid": BracketCurlyIconSolidSharp,
    "thin": BracketCurlyIconThinSharp,
  },
  "sharp-duotone": {
    "light": BracketCurlyIconLightSharpDuotone,
    "regular": BracketCurlyIconRegularSharpDuotone,
    "thin": BracketCurlyIconThinSharpDuotone,
  },
};

export const BracketCurlyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
