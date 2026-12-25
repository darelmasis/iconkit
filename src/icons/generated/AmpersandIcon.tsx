import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AmpersandIconLight as AmpersandIconLightClassic, AmpersandIconRegular as AmpersandIconRegularClassic, AmpersandIconSolid as AmpersandIconSolidClassic, AmpersandIconThin as AmpersandIconThinClassic } from "../static/classic/a.js";
import { AmpersandIconLight as AmpersandIconLightDuotone, AmpersandIconRegular as AmpersandIconRegularDuotone, AmpersandIconThin as AmpersandIconThinDuotone } from "../static/duotone/a.js";
import { AmpersandIconLight as AmpersandIconLightSharp, AmpersandIconRegular as AmpersandIconRegularSharp, AmpersandIconSolid as AmpersandIconSolidSharp, AmpersandIconThin as AmpersandIconThinSharp } from "../static/sharp/a.js";
import { AmpersandIconLight as AmpersandIconLightSharpDuotone, AmpersandIconRegular as AmpersandIconRegularSharpDuotone, AmpersandIconThin as AmpersandIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AmpersandIconLightClassic,
    "regular": AmpersandIconRegularClassic,
    "solid": AmpersandIconSolidClassic,
    "thin": AmpersandIconThinClassic,
  },
  "duotone": {
    "light": AmpersandIconLightDuotone,
    "regular": AmpersandIconRegularDuotone,
    "thin": AmpersandIconThinDuotone,
  },
  "sharp": {
    "light": AmpersandIconLightSharp,
    "regular": AmpersandIconRegularSharp,
    "solid": AmpersandIconSolidSharp,
    "thin": AmpersandIconThinSharp,
  },
  "sharp-duotone": {
    "light": AmpersandIconLightSharpDuotone,
    "regular": AmpersandIconRegularSharpDuotone,
    "thin": AmpersandIconThinSharpDuotone,
  },
};

export const AmpersandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
