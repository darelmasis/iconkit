import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LeftFromBracketIconLight as LeftFromBracketIconLightClassic, LeftFromBracketIconRegular as LeftFromBracketIconRegularClassic, LeftFromBracketIconSolid as LeftFromBracketIconSolidClassic, LeftFromBracketIconThin as LeftFromBracketIconThinClassic } from "../static/classic/l.js";
import { LeftFromBracketIconDefault as LeftFromBracketIconDefaultDuotone, LeftFromBracketIconLight as LeftFromBracketIconLightDuotone, LeftFromBracketIconRegular as LeftFromBracketIconRegularDuotone, LeftFromBracketIconThin as LeftFromBracketIconThinDuotone } from "../static/duotone/l.js";
import { LeftFromBracketIconLight as LeftFromBracketIconLightSharp, LeftFromBracketIconRegular as LeftFromBracketIconRegularSharp, LeftFromBracketIconSolid as LeftFromBracketIconSolidSharp, LeftFromBracketIconThin as LeftFromBracketIconThinSharp } from "../static/sharp/l.js";
import { LeftFromBracketIconLight as LeftFromBracketIconLightSharpDuotone, LeftFromBracketIconRegular as LeftFromBracketIconRegularSharpDuotone, LeftFromBracketIconSolid as LeftFromBracketIconSolidSharpDuotone, LeftFromBracketIconThin as LeftFromBracketIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LeftFromBracketIconLightClassic,
    "regular": LeftFromBracketIconRegularClassic,
    "solid": LeftFromBracketIconSolidClassic,
    "thin": LeftFromBracketIconThinClassic,
  },
  "duotone": {
    "default": LeftFromBracketIconDefaultDuotone,
    "light": LeftFromBracketIconLightDuotone,
    "regular": LeftFromBracketIconRegularDuotone,
    "thin": LeftFromBracketIconThinDuotone,
  },
  "sharp": {
    "light": LeftFromBracketIconLightSharp,
    "regular": LeftFromBracketIconRegularSharp,
    "solid": LeftFromBracketIconSolidSharp,
    "thin": LeftFromBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": LeftFromBracketIconLightSharpDuotone,
    "regular": LeftFromBracketIconRegularSharpDuotone,
    "solid": LeftFromBracketIconSolidSharpDuotone,
    "thin": LeftFromBracketIconThinSharpDuotone,
  },
};

export const LeftFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
