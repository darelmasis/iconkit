import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BitcoinSignIconLight as BitcoinSignIconLightClassic, BitcoinSignIconRegular as BitcoinSignIconRegularClassic, BitcoinSignIconSolid as BitcoinSignIconSolidClassic, BitcoinSignIconThin as BitcoinSignIconThinClassic } from "../static/classic/b.js";
import { BitcoinSignIconDefault as BitcoinSignIconDefaultDuotone, BitcoinSignIconLight as BitcoinSignIconLightDuotone, BitcoinSignIconRegular as BitcoinSignIconRegularDuotone, BitcoinSignIconThin as BitcoinSignIconThinDuotone } from "../static/duotone/b.js";
import { BitcoinSignIconLight as BitcoinSignIconLightSharp, BitcoinSignIconRegular as BitcoinSignIconRegularSharp, BitcoinSignIconSolid as BitcoinSignIconSolidSharp, BitcoinSignIconThin as BitcoinSignIconThinSharp } from "../static/sharp/b.js";
import { BitcoinSignIconLight as BitcoinSignIconLightSharpDuotone, BitcoinSignIconRegular as BitcoinSignIconRegularSharpDuotone, BitcoinSignIconSolid as BitcoinSignIconSolidSharpDuotone, BitcoinSignIconThin as BitcoinSignIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BitcoinSignIconLightClassic,
    "regular": BitcoinSignIconRegularClassic,
    "solid": BitcoinSignIconSolidClassic,
    "thin": BitcoinSignIconThinClassic,
  },
  "duotone": {
    "default": BitcoinSignIconDefaultDuotone,
    "light": BitcoinSignIconLightDuotone,
    "regular": BitcoinSignIconRegularDuotone,
    "thin": BitcoinSignIconThinDuotone,
  },
  "sharp": {
    "light": BitcoinSignIconLightSharp,
    "regular": BitcoinSignIconRegularSharp,
    "solid": BitcoinSignIconSolidSharp,
    "thin": BitcoinSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": BitcoinSignIconLightSharpDuotone,
    "regular": BitcoinSignIconRegularSharpDuotone,
    "solid": BitcoinSignIconSolidSharpDuotone,
    "thin": BitcoinSignIconThinSharpDuotone,
  },
};

export const BitcoinSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
