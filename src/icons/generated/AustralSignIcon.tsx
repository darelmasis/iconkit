import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AustralSignIconLight as AustralSignIconLightClassic, AustralSignIconRegular as AustralSignIconRegularClassic, AustralSignIconSolid as AustralSignIconSolidClassic, AustralSignIconThin as AustralSignIconThinClassic } from "../static/classic/a.js";
import { AustralSignIconDefault as AustralSignIconDefaultDuotone, AustralSignIconLight as AustralSignIconLightDuotone, AustralSignIconRegular as AustralSignIconRegularDuotone, AustralSignIconThin as AustralSignIconThinDuotone } from "../static/duotone/a.js";
import { AustralSignIconLight as AustralSignIconLightSharp, AustralSignIconRegular as AustralSignIconRegularSharp, AustralSignIconSolid as AustralSignIconSolidSharp, AustralSignIconThin as AustralSignIconThinSharp } from "../static/sharp/a.js";
import { AustralSignIconLight as AustralSignIconLightSharpDuotone, AustralSignIconRegular as AustralSignIconRegularSharpDuotone, AustralSignIconSolid as AustralSignIconSolidSharpDuotone, AustralSignIconThin as AustralSignIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AustralSignIconLightClassic,
    "regular": AustralSignIconRegularClassic,
    "solid": AustralSignIconSolidClassic,
    "thin": AustralSignIconThinClassic,
  },
  "duotone": {
    "default": AustralSignIconDefaultDuotone,
    "light": AustralSignIconLightDuotone,
    "regular": AustralSignIconRegularDuotone,
    "thin": AustralSignIconThinDuotone,
  },
  "sharp": {
    "light": AustralSignIconLightSharp,
    "regular": AustralSignIconRegularSharp,
    "solid": AustralSignIconSolidSharp,
    "thin": AustralSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": AustralSignIconLightSharpDuotone,
    "regular": AustralSignIconRegularSharpDuotone,
    "solid": AustralSignIconSolidSharpDuotone,
    "thin": AustralSignIconThinSharpDuotone,
  },
};

export const AustralSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
