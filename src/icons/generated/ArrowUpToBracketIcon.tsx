import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpToBracketIconLight as ArrowUpToBracketIconLightClassic, ArrowUpToBracketIconRegular as ArrowUpToBracketIconRegularClassic, ArrowUpToBracketIconSolid as ArrowUpToBracketIconSolidClassic, ArrowUpToBracketIconThin as ArrowUpToBracketIconThinClassic } from "../static/classic/a.js";
import { ArrowUpToBracketIconDefault as ArrowUpToBracketIconDefaultDuotone, ArrowUpToBracketIconLight as ArrowUpToBracketIconLightDuotone, ArrowUpToBracketIconRegular as ArrowUpToBracketIconRegularDuotone, ArrowUpToBracketIconThin as ArrowUpToBracketIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpToBracketIconDuoSolid as ArrowUpToBracketIconDuoSolidNotdog, ArrowUpToBracketIconSolid as ArrowUpToBracketIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowUpToBracketIconLight as ArrowUpToBracketIconLightSharp, ArrowUpToBracketIconRegular as ArrowUpToBracketIconRegularSharp, ArrowUpToBracketIconSolid as ArrowUpToBracketIconSolidSharp, ArrowUpToBracketIconThin as ArrowUpToBracketIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpToBracketIconLight as ArrowUpToBracketIconLightSharpDuotone, ArrowUpToBracketIconRegular as ArrowUpToBracketIconRegularSharpDuotone, ArrowUpToBracketIconSolid as ArrowUpToBracketIconSolidSharpDuotone, ArrowUpToBracketIconThin as ArrowUpToBracketIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpToBracketIconLightClassic,
    "regular": ArrowUpToBracketIconRegularClassic,
    "solid": ArrowUpToBracketIconSolidClassic,
    "thin": ArrowUpToBracketIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpToBracketIconDefaultDuotone,
    "light": ArrowUpToBracketIconLightDuotone,
    "regular": ArrowUpToBracketIconRegularDuotone,
    "thin": ArrowUpToBracketIconThinDuotone,
  },
  "notdog": {
    "duo-solid": ArrowUpToBracketIconDuoSolidNotdog,
    "solid": ArrowUpToBracketIconSolidNotdog,
  },
  "sharp": {
    "light": ArrowUpToBracketIconLightSharp,
    "regular": ArrowUpToBracketIconRegularSharp,
    "solid": ArrowUpToBracketIconSolidSharp,
    "thin": ArrowUpToBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpToBracketIconLightSharpDuotone,
    "regular": ArrowUpToBracketIconRegularSharpDuotone,
    "solid": ArrowUpToBracketIconSolidSharpDuotone,
    "thin": ArrowUpToBracketIconThinSharpDuotone,
  },
};

export const ArrowUpToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
