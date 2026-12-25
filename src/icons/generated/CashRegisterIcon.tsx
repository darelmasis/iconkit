import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CashRegisterIconLight as CashRegisterIconLightClassic, CashRegisterIconRegular as CashRegisterIconRegularClassic, CashRegisterIconSolid as CashRegisterIconSolidClassic, CashRegisterIconThin as CashRegisterIconThinClassic } from "../static/classic/c.js";
import { CashRegisterIconDefault as CashRegisterIconDefaultDuotone, CashRegisterIconLight as CashRegisterIconLightDuotone, CashRegisterIconRegular as CashRegisterIconRegularDuotone, CashRegisterIconThin as CashRegisterIconThinDuotone } from "../static/duotone/c.js";
import { CashRegisterIconLight as CashRegisterIconLightSharp, CashRegisterIconRegular as CashRegisterIconRegularSharp, CashRegisterIconSolid as CashRegisterIconSolidSharp, CashRegisterIconThin as CashRegisterIconThinSharp } from "../static/sharp/c.js";
import { CashRegisterIconLight as CashRegisterIconLightSharpDuotone, CashRegisterIconRegular as CashRegisterIconRegularSharpDuotone, CashRegisterIconSolid as CashRegisterIconSolidSharpDuotone, CashRegisterIconThin as CashRegisterIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CashRegisterIconLightClassic,
    "regular": CashRegisterIconRegularClassic,
    "solid": CashRegisterIconSolidClassic,
    "thin": CashRegisterIconThinClassic,
  },
  "duotone": {
    "default": CashRegisterIconDefaultDuotone,
    "light": CashRegisterIconLightDuotone,
    "regular": CashRegisterIconRegularDuotone,
    "thin": CashRegisterIconThinDuotone,
  },
  "sharp": {
    "light": CashRegisterIconLightSharp,
    "regular": CashRegisterIconRegularSharp,
    "solid": CashRegisterIconSolidSharp,
    "thin": CashRegisterIconThinSharp,
  },
  "sharp-duotone": {
    "light": CashRegisterIconLightSharpDuotone,
    "regular": CashRegisterIconRegularSharpDuotone,
    "solid": CashRegisterIconSolidSharpDuotone,
    "thin": CashRegisterIconThinSharpDuotone,
  },
};

export const CashRegisterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
