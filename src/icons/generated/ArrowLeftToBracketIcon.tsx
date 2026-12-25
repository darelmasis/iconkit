import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftToBracketIconLight as ArrowLeftToBracketIconLightClassic, ArrowLeftToBracketIconRegular as ArrowLeftToBracketIconRegularClassic, ArrowLeftToBracketIconSolid as ArrowLeftToBracketIconSolidClassic, ArrowLeftToBracketIconThin as ArrowLeftToBracketIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftToBracketIconDefault as ArrowLeftToBracketIconDefaultDuotone, ArrowLeftToBracketIconLight as ArrowLeftToBracketIconLightDuotone, ArrowLeftToBracketIconRegular as ArrowLeftToBracketIconRegularDuotone, ArrowLeftToBracketIconThin as ArrowLeftToBracketIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftToBracketIconLight as ArrowLeftToBracketIconLightSharp, ArrowLeftToBracketIconRegular as ArrowLeftToBracketIconRegularSharp, ArrowLeftToBracketIconSolid as ArrowLeftToBracketIconSolidSharp, ArrowLeftToBracketIconThin as ArrowLeftToBracketIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftToBracketIconLight as ArrowLeftToBracketIconLightSharpDuotone, ArrowLeftToBracketIconRegular as ArrowLeftToBracketIconRegularSharpDuotone, ArrowLeftToBracketIconSolid as ArrowLeftToBracketIconSolidSharpDuotone, ArrowLeftToBracketIconThin as ArrowLeftToBracketIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowLeftToBracketIconLightClassic,
    "regular": ArrowLeftToBracketIconRegularClassic,
    "solid": ArrowLeftToBracketIconSolidClassic,
    "thin": ArrowLeftToBracketIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftToBracketIconDefaultDuotone,
    "light": ArrowLeftToBracketIconLightDuotone,
    "regular": ArrowLeftToBracketIconRegularDuotone,
    "thin": ArrowLeftToBracketIconThinDuotone,
  },
  "sharp": {
    "light": ArrowLeftToBracketIconLightSharp,
    "regular": ArrowLeftToBracketIconRegularSharp,
    "solid": ArrowLeftToBracketIconSolidSharp,
    "thin": ArrowLeftToBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftToBracketIconLightSharpDuotone,
    "regular": ArrowLeftToBracketIconRegularSharpDuotone,
    "solid": ArrowLeftToBracketIconSolidSharpDuotone,
    "thin": ArrowLeftToBracketIconThinSharpDuotone,
  },
};

export const ArrowLeftToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
