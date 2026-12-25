import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NfcSymbolIconDefault as NfcSymbolIconDefaultBrands } from "../static/brands/n.js";
import { NfcSymbolIconLight as NfcSymbolIconLightClassic, NfcSymbolIconRegular as NfcSymbolIconRegularClassic, NfcSymbolIconSolid as NfcSymbolIconSolidClassic, NfcSymbolIconThin as NfcSymbolIconThinClassic } from "../static/classic/n.js";
import { NfcSymbolIconDefault as NfcSymbolIconDefaultDuotone, NfcSymbolIconLight as NfcSymbolIconLightDuotone, NfcSymbolIconRegular as NfcSymbolIconRegularDuotone, NfcSymbolIconThin as NfcSymbolIconThinDuotone } from "../static/duotone/n.js";
import { NfcSymbolIconLight as NfcSymbolIconLightSharp, NfcSymbolIconRegular as NfcSymbolIconRegularSharp, NfcSymbolIconSolid as NfcSymbolIconSolidSharp, NfcSymbolIconThin as NfcSymbolIconThinSharp } from "../static/sharp/n.js";
import { NfcSymbolIconLight as NfcSymbolIconLightSharpDuotone, NfcSymbolIconRegular as NfcSymbolIconRegularSharpDuotone, NfcSymbolIconSolid as NfcSymbolIconSolidSharpDuotone, NfcSymbolIconThin as NfcSymbolIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "brands": {
    "default": NfcSymbolIconDefaultBrands,
  },
  "classic": {
    "light": NfcSymbolIconLightClassic,
    "regular": NfcSymbolIconRegularClassic,
    "solid": NfcSymbolIconSolidClassic,
    "thin": NfcSymbolIconThinClassic,
  },
  "duotone": {
    "default": NfcSymbolIconDefaultDuotone,
    "light": NfcSymbolIconLightDuotone,
    "regular": NfcSymbolIconRegularDuotone,
    "thin": NfcSymbolIconThinDuotone,
  },
  "sharp": {
    "light": NfcSymbolIconLightSharp,
    "regular": NfcSymbolIconRegularSharp,
    "solid": NfcSymbolIconSolidSharp,
    "thin": NfcSymbolIconThinSharp,
  },
  "sharp-duotone": {
    "light": NfcSymbolIconLightSharpDuotone,
    "regular": NfcSymbolIconRegularSharpDuotone,
    "solid": NfcSymbolIconSolidSharpDuotone,
    "thin": NfcSymbolIconThinSharpDuotone,
  },
};

export const NfcSymbolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
