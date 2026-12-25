import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftFromBracketIconLight as ArrowLeftFromBracketIconLightClassic, ArrowLeftFromBracketIconRegular as ArrowLeftFromBracketIconRegularClassic, ArrowLeftFromBracketIconSolid as ArrowLeftFromBracketIconSolidClassic, ArrowLeftFromBracketIconThin as ArrowLeftFromBracketIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftFromBracketIconDefault as ArrowLeftFromBracketIconDefaultDuotone, ArrowLeftFromBracketIconLight as ArrowLeftFromBracketIconLightDuotone, ArrowLeftFromBracketIconRegular as ArrowLeftFromBracketIconRegularDuotone, ArrowLeftFromBracketIconThin as ArrowLeftFromBracketIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftFromBracketIconLight as ArrowLeftFromBracketIconLightSharp, ArrowLeftFromBracketIconRegular as ArrowLeftFromBracketIconRegularSharp, ArrowLeftFromBracketIconSolid as ArrowLeftFromBracketIconSolidSharp, ArrowLeftFromBracketIconThin as ArrowLeftFromBracketIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftFromBracketIconLight as ArrowLeftFromBracketIconLightSharpDuotone, ArrowLeftFromBracketIconRegular as ArrowLeftFromBracketIconRegularSharpDuotone, ArrowLeftFromBracketIconSolid as ArrowLeftFromBracketIconSolidSharpDuotone, ArrowLeftFromBracketIconThin as ArrowLeftFromBracketIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowLeftFromBracketIconLightClassic,
    "regular": ArrowLeftFromBracketIconRegularClassic,
    "solid": ArrowLeftFromBracketIconSolidClassic,
    "thin": ArrowLeftFromBracketIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftFromBracketIconDefaultDuotone,
    "light": ArrowLeftFromBracketIconLightDuotone,
    "regular": ArrowLeftFromBracketIconRegularDuotone,
    "thin": ArrowLeftFromBracketIconThinDuotone,
  },
  "sharp": {
    "light": ArrowLeftFromBracketIconLightSharp,
    "regular": ArrowLeftFromBracketIconRegularSharp,
    "solid": ArrowLeftFromBracketIconSolidSharp,
    "thin": ArrowLeftFromBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftFromBracketIconLightSharpDuotone,
    "regular": ArrowLeftFromBracketIconRegularSharpDuotone,
    "solid": ArrowLeftFromBracketIconSolidSharpDuotone,
    "thin": ArrowLeftFromBracketIconThinSharpDuotone,
  },
};

export const ArrowLeftFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
