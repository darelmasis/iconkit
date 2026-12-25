import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DownToBracketIconLight as DownToBracketIconLightClassic, DownToBracketIconRegular as DownToBracketIconRegularClassic, DownToBracketIconSolid as DownToBracketIconSolidClassic, DownToBracketIconThin as DownToBracketIconThinClassic } from "../static/classic/d.js";
import { DownToBracketIconDefault as DownToBracketIconDefaultDuotone, DownToBracketIconLight as DownToBracketIconLightDuotone, DownToBracketIconRegular as DownToBracketIconRegularDuotone, DownToBracketIconThin as DownToBracketIconThinDuotone } from "../static/duotone/d.js";
import { DownToBracketIconLight as DownToBracketIconLightSharp, DownToBracketIconRegular as DownToBracketIconRegularSharp, DownToBracketIconSolid as DownToBracketIconSolidSharp, DownToBracketIconThin as DownToBracketIconThinSharp } from "../static/sharp/d.js";
import { DownToBracketIconLight as DownToBracketIconLightSharpDuotone, DownToBracketIconRegular as DownToBracketIconRegularSharpDuotone, DownToBracketIconSolid as DownToBracketIconSolidSharpDuotone, DownToBracketIconThin as DownToBracketIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DownToBracketIconLightClassic,
    "regular": DownToBracketIconRegularClassic,
    "solid": DownToBracketIconSolidClassic,
    "thin": DownToBracketIconThinClassic,
  },
  "duotone": {
    "default": DownToBracketIconDefaultDuotone,
    "light": DownToBracketIconLightDuotone,
    "regular": DownToBracketIconRegularDuotone,
    "thin": DownToBracketIconThinDuotone,
  },
  "sharp": {
    "light": DownToBracketIconLightSharp,
    "regular": DownToBracketIconRegularSharp,
    "solid": DownToBracketIconSolidSharp,
    "thin": DownToBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": DownToBracketIconLightSharpDuotone,
    "regular": DownToBracketIconRegularSharpDuotone,
    "solid": DownToBracketIconSolidSharpDuotone,
    "thin": DownToBracketIconThinSharpDuotone,
  },
};

export const DownToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
