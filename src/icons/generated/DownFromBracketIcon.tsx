import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DownFromBracketIconLight as DownFromBracketIconLightClassic, DownFromBracketIconRegular as DownFromBracketIconRegularClassic, DownFromBracketIconSolid as DownFromBracketIconSolidClassic, DownFromBracketIconThin as DownFromBracketIconThinClassic } from "../static/classic/d.js";
import { DownFromBracketIconDefault as DownFromBracketIconDefaultDuotone, DownFromBracketIconLight as DownFromBracketIconLightDuotone, DownFromBracketIconRegular as DownFromBracketIconRegularDuotone, DownFromBracketIconThin as DownFromBracketIconThinDuotone } from "../static/duotone/d.js";
import { DownFromBracketIconLight as DownFromBracketIconLightSharp, DownFromBracketIconRegular as DownFromBracketIconRegularSharp, DownFromBracketIconSolid as DownFromBracketIconSolidSharp, DownFromBracketIconThin as DownFromBracketIconThinSharp } from "../static/sharp/d.js";
import { DownFromBracketIconLight as DownFromBracketIconLightSharpDuotone, DownFromBracketIconRegular as DownFromBracketIconRegularSharpDuotone, DownFromBracketIconSolid as DownFromBracketIconSolidSharpDuotone, DownFromBracketIconThin as DownFromBracketIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DownFromBracketIconLightClassic,
    "regular": DownFromBracketIconRegularClassic,
    "solid": DownFromBracketIconSolidClassic,
    "thin": DownFromBracketIconThinClassic,
  },
  "duotone": {
    "default": DownFromBracketIconDefaultDuotone,
    "light": DownFromBracketIconLightDuotone,
    "regular": DownFromBracketIconRegularDuotone,
    "thin": DownFromBracketIconThinDuotone,
  },
  "sharp": {
    "light": DownFromBracketIconLightSharp,
    "regular": DownFromBracketIconRegularSharp,
    "solid": DownFromBracketIconSolidSharp,
    "thin": DownFromBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": DownFromBracketIconLightSharpDuotone,
    "regular": DownFromBracketIconRegularSharpDuotone,
    "solid": DownFromBracketIconSolidSharpDuotone,
    "thin": DownFromBracketIconThinSharpDuotone,
  },
};

export const DownFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
