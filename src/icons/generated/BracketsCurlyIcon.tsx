import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BracketsCurlyIconLight as BracketsCurlyIconLightClassic, BracketsCurlyIconRegular as BracketsCurlyIconRegularClassic, BracketsCurlyIconSolid as BracketsCurlyIconSolidClassic, BracketsCurlyIconThin as BracketsCurlyIconThinClassic } from "../static/classic/b.js";
import { BracketsCurlyIconDefault as BracketsCurlyIconDefaultDuotone, BracketsCurlyIconLight as BracketsCurlyIconLightDuotone, BracketsCurlyIconRegular as BracketsCurlyIconRegularDuotone, BracketsCurlyIconThin as BracketsCurlyIconThinDuotone } from "../static/duotone/b.js";
import { BracketsCurlyIconLight as BracketsCurlyIconLightSharp, BracketsCurlyIconRegular as BracketsCurlyIconRegularSharp, BracketsCurlyIconSolid as BracketsCurlyIconSolidSharp, BracketsCurlyIconThin as BracketsCurlyIconThinSharp } from "../static/sharp/b.js";
import { BracketsCurlyIconLight as BracketsCurlyIconLightSharpDuotone, BracketsCurlyIconRegular as BracketsCurlyIconRegularSharpDuotone, BracketsCurlyIconSolid as BracketsCurlyIconSolidSharpDuotone, BracketsCurlyIconThin as BracketsCurlyIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BracketsCurlyIconLightClassic,
    "regular": BracketsCurlyIconRegularClassic,
    "solid": BracketsCurlyIconSolidClassic,
    "thin": BracketsCurlyIconThinClassic,
  },
  "duotone": {
    "default": BracketsCurlyIconDefaultDuotone,
    "light": BracketsCurlyIconLightDuotone,
    "regular": BracketsCurlyIconRegularDuotone,
    "thin": BracketsCurlyIconThinDuotone,
  },
  "sharp": {
    "light": BracketsCurlyIconLightSharp,
    "regular": BracketsCurlyIconRegularSharp,
    "solid": BracketsCurlyIconSolidSharp,
    "thin": BracketsCurlyIconThinSharp,
  },
  "sharp-duotone": {
    "light": BracketsCurlyIconLightSharpDuotone,
    "regular": BracketsCurlyIconRegularSharpDuotone,
    "solid": BracketsCurlyIconSolidSharpDuotone,
    "thin": BracketsCurlyIconThinSharpDuotone,
  },
};

export const BracketsCurlyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
