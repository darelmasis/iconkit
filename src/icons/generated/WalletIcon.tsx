import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WalletIconLight as WalletIconLightClassic, WalletIconRegular as WalletIconRegularClassic, WalletIconSolid as WalletIconSolidClassic, WalletIconThin as WalletIconThinClassic } from "../static/classic/w.js";
import { WalletIconDefault as WalletIconDefaultDuotone, WalletIconLight as WalletIconLightDuotone, WalletIconRegular as WalletIconRegularDuotone, WalletIconThin as WalletIconThinDuotone } from "../static/duotone/w.js";
import { WalletIconLight as WalletIconLightSharp, WalletIconRegular as WalletIconRegularSharp, WalletIconSolid as WalletIconSolidSharp, WalletIconThin as WalletIconThinSharp } from "../static/sharp/w.js";
import { WalletIconLight as WalletIconLightSharpDuotone, WalletIconRegular as WalletIconRegularSharpDuotone, WalletIconSolid as WalletIconSolidSharpDuotone, WalletIconThin as WalletIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WalletIconLightClassic,
    "regular": WalletIconRegularClassic,
    "solid": WalletIconSolidClassic,
    "thin": WalletIconThinClassic,
  },
  "duotone": {
    "default": WalletIconDefaultDuotone,
    "light": WalletIconLightDuotone,
    "regular": WalletIconRegularDuotone,
    "thin": WalletIconThinDuotone,
  },
  "sharp": {
    "light": WalletIconLightSharp,
    "regular": WalletIconRegularSharp,
    "solid": WalletIconSolidSharp,
    "thin": WalletIconThinSharp,
  },
  "sharp-duotone": {
    "light": WalletIconLightSharpDuotone,
    "regular": WalletIconRegularSharpDuotone,
    "solid": WalletIconSolidSharpDuotone,
    "thin": WalletIconThinSharpDuotone,
  },
};

export const WalletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
