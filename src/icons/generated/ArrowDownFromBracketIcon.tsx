import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownFromBracketIconLight as ArrowDownFromBracketIconLightClassic, ArrowDownFromBracketIconRegular as ArrowDownFromBracketIconRegularClassic, ArrowDownFromBracketIconSolid as ArrowDownFromBracketIconSolidClassic, ArrowDownFromBracketIconThin as ArrowDownFromBracketIconThinClassic } from "../static/classic/a.js";
import { ArrowDownFromBracketIconDefault as ArrowDownFromBracketIconDefaultDuotone, ArrowDownFromBracketIconLight as ArrowDownFromBracketIconLightDuotone, ArrowDownFromBracketIconRegular as ArrowDownFromBracketIconRegularDuotone, ArrowDownFromBracketIconThin as ArrowDownFromBracketIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownFromBracketIconLight as ArrowDownFromBracketIconLightSharp, ArrowDownFromBracketIconRegular as ArrowDownFromBracketIconRegularSharp, ArrowDownFromBracketIconSolid as ArrowDownFromBracketIconSolidSharp, ArrowDownFromBracketIconThin as ArrowDownFromBracketIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownFromBracketIconLight as ArrowDownFromBracketIconLightSharpDuotone, ArrowDownFromBracketIconRegular as ArrowDownFromBracketIconRegularSharpDuotone, ArrowDownFromBracketIconSolid as ArrowDownFromBracketIconSolidSharpDuotone, ArrowDownFromBracketIconThin as ArrowDownFromBracketIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownFromBracketIconLightClassic,
    "regular": ArrowDownFromBracketIconRegularClassic,
    "solid": ArrowDownFromBracketIconSolidClassic,
    "thin": ArrowDownFromBracketIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownFromBracketIconDefaultDuotone,
    "light": ArrowDownFromBracketIconLightDuotone,
    "regular": ArrowDownFromBracketIconRegularDuotone,
    "thin": ArrowDownFromBracketIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownFromBracketIconLightSharp,
    "regular": ArrowDownFromBracketIconRegularSharp,
    "solid": ArrowDownFromBracketIconSolidSharp,
    "thin": ArrowDownFromBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownFromBracketIconLightSharpDuotone,
    "regular": ArrowDownFromBracketIconRegularSharpDuotone,
    "solid": ArrowDownFromBracketIconSolidSharpDuotone,
    "thin": ArrowDownFromBracketIconThinSharpDuotone,
  },
};

export const ArrowDownFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
