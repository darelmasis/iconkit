import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UpToBracketIconLight as UpToBracketIconLightClassic, UpToBracketIconRegular as UpToBracketIconRegularClassic, UpToBracketIconSolid as UpToBracketIconSolidClassic, UpToBracketIconThin as UpToBracketIconThinClassic } from "../static/classic/u.js";
import { UpToBracketIconDefault as UpToBracketIconDefaultDuotone, UpToBracketIconLight as UpToBracketIconLightDuotone, UpToBracketIconRegular as UpToBracketIconRegularDuotone, UpToBracketIconThin as UpToBracketIconThinDuotone } from "../static/duotone/u.js";
import { UpToBracketIconLight as UpToBracketIconLightSharp, UpToBracketIconRegular as UpToBracketIconRegularSharp, UpToBracketIconSolid as UpToBracketIconSolidSharp, UpToBracketIconThin as UpToBracketIconThinSharp } from "../static/sharp/u.js";
import { UpToBracketIconLight as UpToBracketIconLightSharpDuotone, UpToBracketIconRegular as UpToBracketIconRegularSharpDuotone, UpToBracketIconSolid as UpToBracketIconSolidSharpDuotone, UpToBracketIconThin as UpToBracketIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UpToBracketIconLightClassic,
    "regular": UpToBracketIconRegularClassic,
    "solid": UpToBracketIconSolidClassic,
    "thin": UpToBracketIconThinClassic,
  },
  "duotone": {
    "default": UpToBracketIconDefaultDuotone,
    "light": UpToBracketIconLightDuotone,
    "regular": UpToBracketIconRegularDuotone,
    "thin": UpToBracketIconThinDuotone,
  },
  "sharp": {
    "light": UpToBracketIconLightSharp,
    "regular": UpToBracketIconRegularSharp,
    "solid": UpToBracketIconSolidSharp,
    "thin": UpToBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": UpToBracketIconLightSharpDuotone,
    "regular": UpToBracketIconRegularSharpDuotone,
    "solid": UpToBracketIconSolidSharpDuotone,
    "thin": UpToBracketIconThinSharpDuotone,
  },
};

export const UpToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
