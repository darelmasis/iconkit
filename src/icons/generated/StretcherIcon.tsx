import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StretcherIconLight as StretcherIconLightClassic, StretcherIconRegular as StretcherIconRegularClassic, StretcherIconSolid as StretcherIconSolidClassic, StretcherIconThin as StretcherIconThinClassic } from "../static/classic/s.js";
import { StretcherIconDefault as StretcherIconDefaultDuotone, StretcherIconLight as StretcherIconLightDuotone, StretcherIconRegular as StretcherIconRegularDuotone, StretcherIconThin as StretcherIconThinDuotone } from "../static/duotone/s.js";
import { StretcherIconLight as StretcherIconLightSharp, StretcherIconRegular as StretcherIconRegularSharp, StretcherIconSolid as StretcherIconSolidSharp, StretcherIconThin as StretcherIconThinSharp } from "../static/sharp/s.js";
import { StretcherIconLight as StretcherIconLightSharpDuotone, StretcherIconRegular as StretcherIconRegularSharpDuotone, StretcherIconSolid as StretcherIconSolidSharpDuotone, StretcherIconThin as StretcherIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StretcherIconLightClassic,
    "regular": StretcherIconRegularClassic,
    "solid": StretcherIconSolidClassic,
    "thin": StretcherIconThinClassic,
  },
  "duotone": {
    "default": StretcherIconDefaultDuotone,
    "light": StretcherIconLightDuotone,
    "regular": StretcherIconRegularDuotone,
    "thin": StretcherIconThinDuotone,
  },
  "sharp": {
    "light": StretcherIconLightSharp,
    "regular": StretcherIconRegularSharp,
    "solid": StretcherIconSolidSharp,
    "thin": StretcherIconThinSharp,
  },
  "sharp-duotone": {
    "light": StretcherIconLightSharpDuotone,
    "regular": StretcherIconRegularSharpDuotone,
    "solid": StretcherIconSolidSharpDuotone,
    "thin": StretcherIconThinSharpDuotone,
  },
};

export const StretcherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
