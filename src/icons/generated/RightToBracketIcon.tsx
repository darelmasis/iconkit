import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RightToBracketIconLight as RightToBracketIconLightClassic, RightToBracketIconRegular as RightToBracketIconRegularClassic, RightToBracketIconSolid as RightToBracketIconSolidClassic, RightToBracketIconThin as RightToBracketIconThinClassic } from "../static/classic/r.js";
import { RightToBracketIconDefault as RightToBracketIconDefaultDuotone, RightToBracketIconLight as RightToBracketIconLightDuotone, RightToBracketIconRegular as RightToBracketIconRegularDuotone, RightToBracketIconThin as RightToBracketIconThinDuotone } from "../static/duotone/r.js";
import { RightToBracketIconLight as RightToBracketIconLightSharp, RightToBracketIconRegular as RightToBracketIconRegularSharp, RightToBracketIconSolid as RightToBracketIconSolidSharp, RightToBracketIconThin as RightToBracketIconThinSharp } from "../static/sharp/r.js";
import { RightToBracketIconLight as RightToBracketIconLightSharpDuotone, RightToBracketIconRegular as RightToBracketIconRegularSharpDuotone, RightToBracketIconSolid as RightToBracketIconSolidSharpDuotone, RightToBracketIconThin as RightToBracketIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RightToBracketIconLightClassic,
    "regular": RightToBracketIconRegularClassic,
    "solid": RightToBracketIconSolidClassic,
    "thin": RightToBracketIconThinClassic,
  },
  "duotone": {
    "default": RightToBracketIconDefaultDuotone,
    "light": RightToBracketIconLightDuotone,
    "regular": RightToBracketIconRegularDuotone,
    "thin": RightToBracketIconThinDuotone,
  },
  "sharp": {
    "light": RightToBracketIconLightSharp,
    "regular": RightToBracketIconRegularSharp,
    "solid": RightToBracketIconSolidSharp,
    "thin": RightToBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": RightToBracketIconLightSharpDuotone,
    "regular": RightToBracketIconRegularSharpDuotone,
    "solid": RightToBracketIconSolidSharpDuotone,
    "thin": RightToBracketIconThinSharpDuotone,
  },
};

export const RightToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
