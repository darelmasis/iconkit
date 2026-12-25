import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PalletBoxIconLight as PalletBoxIconLightClassic, PalletBoxIconRegular as PalletBoxIconRegularClassic, PalletBoxIconSolid as PalletBoxIconSolidClassic, PalletBoxIconThin as PalletBoxIconThinClassic } from "../static/classic/p.js";
import { PalletBoxIconDefault as PalletBoxIconDefaultDuotone, PalletBoxIconLight as PalletBoxIconLightDuotone, PalletBoxIconRegular as PalletBoxIconRegularDuotone, PalletBoxIconThin as PalletBoxIconThinDuotone } from "../static/duotone/p.js";
import { PalletBoxIconLight as PalletBoxIconLightSharp, PalletBoxIconRegular as PalletBoxIconRegularSharp, PalletBoxIconSolid as PalletBoxIconSolidSharp, PalletBoxIconThin as PalletBoxIconThinSharp } from "../static/sharp/p.js";
import { PalletBoxIconLight as PalletBoxIconLightSharpDuotone, PalletBoxIconRegular as PalletBoxIconRegularSharpDuotone, PalletBoxIconSolid as PalletBoxIconSolidSharpDuotone, PalletBoxIconThin as PalletBoxIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PalletBoxIconLightClassic,
    "regular": PalletBoxIconRegularClassic,
    "solid": PalletBoxIconSolidClassic,
    "thin": PalletBoxIconThinClassic,
  },
  "duotone": {
    "default": PalletBoxIconDefaultDuotone,
    "light": PalletBoxIconLightDuotone,
    "regular": PalletBoxIconRegularDuotone,
    "thin": PalletBoxIconThinDuotone,
  },
  "sharp": {
    "light": PalletBoxIconLightSharp,
    "regular": PalletBoxIconRegularSharp,
    "solid": PalletBoxIconSolidSharp,
    "thin": PalletBoxIconThinSharp,
  },
  "sharp-duotone": {
    "light": PalletBoxIconLightSharpDuotone,
    "regular": PalletBoxIconRegularSharpDuotone,
    "solid": PalletBoxIconSolidSharpDuotone,
    "thin": PalletBoxIconThinSharpDuotone,
  },
};

export const PalletBoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
