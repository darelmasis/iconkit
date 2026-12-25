import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UpFromBracketIconLight as UpFromBracketIconLightClassic, UpFromBracketIconRegular as UpFromBracketIconRegularClassic, UpFromBracketIconSolid as UpFromBracketIconSolidClassic, UpFromBracketIconThin as UpFromBracketIconThinClassic } from "../static/classic/u.js";
import { UpFromBracketIconDefault as UpFromBracketIconDefaultDuotone, UpFromBracketIconLight as UpFromBracketIconLightDuotone, UpFromBracketIconRegular as UpFromBracketIconRegularDuotone, UpFromBracketIconThin as UpFromBracketIconThinDuotone } from "../static/duotone/u.js";
import { UpFromBracketIconLight as UpFromBracketIconLightSharp, UpFromBracketIconRegular as UpFromBracketIconRegularSharp, UpFromBracketIconSolid as UpFromBracketIconSolidSharp, UpFromBracketIconThin as UpFromBracketIconThinSharp } from "../static/sharp/u.js";
import { UpFromBracketIconLight as UpFromBracketIconLightSharpDuotone, UpFromBracketIconRegular as UpFromBracketIconRegularSharpDuotone, UpFromBracketIconSolid as UpFromBracketIconSolidSharpDuotone, UpFromBracketIconThin as UpFromBracketIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UpFromBracketIconLightClassic,
    "regular": UpFromBracketIconRegularClassic,
    "solid": UpFromBracketIconSolidClassic,
    "thin": UpFromBracketIconThinClassic,
  },
  "duotone": {
    "default": UpFromBracketIconDefaultDuotone,
    "light": UpFromBracketIconLightDuotone,
    "regular": UpFromBracketIconRegularDuotone,
    "thin": UpFromBracketIconThinDuotone,
  },
  "sharp": {
    "light": UpFromBracketIconLightSharp,
    "regular": UpFromBracketIconRegularSharp,
    "solid": UpFromBracketIconSolidSharp,
    "thin": UpFromBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": UpFromBracketIconLightSharpDuotone,
    "regular": UpFromBracketIconRegularSharpDuotone,
    "solid": UpFromBracketIconSolidSharpDuotone,
    "thin": UpFromBracketIconThinSharpDuotone,
  },
};

export const UpFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
