import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LeftToBracketIconLight as LeftToBracketIconLightClassic, LeftToBracketIconRegular as LeftToBracketIconRegularClassic, LeftToBracketIconSolid as LeftToBracketIconSolidClassic, LeftToBracketIconThin as LeftToBracketIconThinClassic } from "../static/classic/l.js";
import { LeftToBracketIconDefault as LeftToBracketIconDefaultDuotone, LeftToBracketIconLight as LeftToBracketIconLightDuotone, LeftToBracketIconRegular as LeftToBracketIconRegularDuotone, LeftToBracketIconThin as LeftToBracketIconThinDuotone } from "../static/duotone/l.js";
import { LeftToBracketIconLight as LeftToBracketIconLightSharp, LeftToBracketIconRegular as LeftToBracketIconRegularSharp, LeftToBracketIconSolid as LeftToBracketIconSolidSharp, LeftToBracketIconThin as LeftToBracketIconThinSharp } from "../static/sharp/l.js";
import { LeftToBracketIconLight as LeftToBracketIconLightSharpDuotone, LeftToBracketIconRegular as LeftToBracketIconRegularSharpDuotone, LeftToBracketIconSolid as LeftToBracketIconSolidSharpDuotone, LeftToBracketIconThin as LeftToBracketIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LeftToBracketIconLightClassic,
    "regular": LeftToBracketIconRegularClassic,
    "solid": LeftToBracketIconSolidClassic,
    "thin": LeftToBracketIconThinClassic,
  },
  "duotone": {
    "default": LeftToBracketIconDefaultDuotone,
    "light": LeftToBracketIconLightDuotone,
    "regular": LeftToBracketIconRegularDuotone,
    "thin": LeftToBracketIconThinDuotone,
  },
  "sharp": {
    "light": LeftToBracketIconLightSharp,
    "regular": LeftToBracketIconRegularSharp,
    "solid": LeftToBracketIconSolidSharp,
    "thin": LeftToBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": LeftToBracketIconLightSharpDuotone,
    "regular": LeftToBracketIconRegularSharpDuotone,
    "solid": LeftToBracketIconSolidSharpDuotone,
    "thin": LeftToBracketIconThinSharpDuotone,
  },
};

export const LeftToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
