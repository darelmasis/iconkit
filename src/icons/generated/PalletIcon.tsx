import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PalletIconLight as PalletIconLightClassic, PalletIconRegular as PalletIconRegularClassic, PalletIconSolid as PalletIconSolidClassic, PalletIconThin as PalletIconThinClassic } from "../static/classic/p.js";
import { PalletIconLight as PalletIconLightDuotone, PalletIconRegular as PalletIconRegularDuotone, PalletIconThin as PalletIconThinDuotone } from "../static/duotone/p.js";
import { PalletIconLight as PalletIconLightSharp, PalletIconRegular as PalletIconRegularSharp, PalletIconSolid as PalletIconSolidSharp, PalletIconThin as PalletIconThinSharp } from "../static/sharp/p.js";
import { PalletIconLight as PalletIconLightSharpDuotone, PalletIconRegular as PalletIconRegularSharpDuotone, PalletIconThin as PalletIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PalletIconLightClassic,
    "regular": PalletIconRegularClassic,
    "solid": PalletIconSolidClassic,
    "thin": PalletIconThinClassic,
  },
  "duotone": {
    "light": PalletIconLightDuotone,
    "regular": PalletIconRegularDuotone,
    "thin": PalletIconThinDuotone,
  },
  "sharp": {
    "light": PalletIconLightSharp,
    "regular": PalletIconRegularSharp,
    "solid": PalletIconSolidSharp,
    "thin": PalletIconThinSharp,
  },
  "sharp-duotone": {
    "light": PalletIconLightSharpDuotone,
    "regular": PalletIconRegularSharpDuotone,
    "thin": PalletIconThinSharpDuotone,
  },
};

export const PalletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
