import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BracketIconLight as BracketIconLightClassic, BracketIconRegular as BracketIconRegularClassic, BracketIconSolid as BracketIconSolidClassic, BracketIconThin as BracketIconThinClassic } from "../static/classic/b.js";
import { BracketIconLight as BracketIconLightDuotone, BracketIconRegular as BracketIconRegularDuotone, BracketIconThin as BracketIconThinDuotone } from "../static/duotone/b.js";
import { BracketIconLight as BracketIconLightSharp, BracketIconRegular as BracketIconRegularSharp, BracketIconSolid as BracketIconSolidSharp, BracketIconThin as BracketIconThinSharp } from "../static/sharp/b.js";
import { BracketIconLight as BracketIconLightSharpDuotone, BracketIconRegular as BracketIconRegularSharpDuotone, BracketIconThin as BracketIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BracketIconLightClassic,
    "regular": BracketIconRegularClassic,
    "solid": BracketIconSolidClassic,
    "thin": BracketIconThinClassic,
  },
  "duotone": {
    "light": BracketIconLightDuotone,
    "regular": BracketIconRegularDuotone,
    "thin": BracketIconThinDuotone,
  },
  "sharp": {
    "light": BracketIconLightSharp,
    "regular": BracketIconRegularSharp,
    "solid": BracketIconSolidSharp,
    "thin": BracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": BracketIconLightSharpDuotone,
    "regular": BracketIconRegularSharpDuotone,
    "thin": BracketIconThinSharpDuotone,
  },
};

export const BracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
