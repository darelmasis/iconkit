import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HelicopterSymbolIconLight as HelicopterSymbolIconLightClassic, HelicopterSymbolIconRegular as HelicopterSymbolIconRegularClassic, HelicopterSymbolIconSolid as HelicopterSymbolIconSolidClassic, HelicopterSymbolIconThin as HelicopterSymbolIconThinClassic } from "../static/classic/h.js";
import { HelicopterSymbolIconDefault as HelicopterSymbolIconDefaultDuotone, HelicopterSymbolIconLight as HelicopterSymbolIconLightDuotone, HelicopterSymbolIconRegular as HelicopterSymbolIconRegularDuotone, HelicopterSymbolIconThin as HelicopterSymbolIconThinDuotone } from "../static/duotone/h.js";
import { HelicopterSymbolIconLight as HelicopterSymbolIconLightSharp, HelicopterSymbolIconRegular as HelicopterSymbolIconRegularSharp, HelicopterSymbolIconSolid as HelicopterSymbolIconSolidSharp, HelicopterSymbolIconThin as HelicopterSymbolIconThinSharp } from "../static/sharp/h.js";
import { HelicopterSymbolIconLight as HelicopterSymbolIconLightSharpDuotone, HelicopterSymbolIconRegular as HelicopterSymbolIconRegularSharpDuotone, HelicopterSymbolIconSolid as HelicopterSymbolIconSolidSharpDuotone, HelicopterSymbolIconThin as HelicopterSymbolIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HelicopterSymbolIconLightClassic,
    "regular": HelicopterSymbolIconRegularClassic,
    "solid": HelicopterSymbolIconSolidClassic,
    "thin": HelicopterSymbolIconThinClassic,
  },
  "duotone": {
    "default": HelicopterSymbolIconDefaultDuotone,
    "light": HelicopterSymbolIconLightDuotone,
    "regular": HelicopterSymbolIconRegularDuotone,
    "thin": HelicopterSymbolIconThinDuotone,
  },
  "sharp": {
    "light": HelicopterSymbolIconLightSharp,
    "regular": HelicopterSymbolIconRegularSharp,
    "solid": HelicopterSymbolIconSolidSharp,
    "thin": HelicopterSymbolIconThinSharp,
  },
  "sharp-duotone": {
    "light": HelicopterSymbolIconLightSharpDuotone,
    "regular": HelicopterSymbolIconRegularSharpDuotone,
    "solid": HelicopterSymbolIconSolidSharpDuotone,
    "thin": HelicopterSymbolIconThinSharpDuotone,
  },
};

export const HelicopterSymbolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
