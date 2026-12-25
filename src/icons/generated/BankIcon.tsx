import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BankIconLight as BankIconLightClassic, BankIconRegular as BankIconRegularClassic, BankIconSolid as BankIconSolidClassic, BankIconThin as BankIconThinClassic } from "../static/classic/b.js";
import { BankIconDefault as BankIconDefaultDuotone, BankIconLight as BankIconLightDuotone, BankIconRegular as BankIconRegularDuotone, BankIconThin as BankIconThinDuotone } from "../static/duotone/b.js";
import { BankIconLight as BankIconLightSharp, BankIconRegular as BankIconRegularSharp, BankIconSolid as BankIconSolidSharp, BankIconThin as BankIconThinSharp } from "../static/sharp/b.js";
import { BankIconLight as BankIconLightSharpDuotone, BankIconRegular as BankIconRegularSharpDuotone, BankIconSolid as BankIconSolidSharpDuotone, BankIconThin as BankIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BankIconLightClassic,
    "regular": BankIconRegularClassic,
    "solid": BankIconSolidClassic,
    "thin": BankIconThinClassic,
  },
  "duotone": {
    "default": BankIconDefaultDuotone,
    "light": BankIconLightDuotone,
    "regular": BankIconRegularDuotone,
    "thin": BankIconThinDuotone,
  },
  "sharp": {
    "light": BankIconLightSharp,
    "regular": BankIconRegularSharp,
    "solid": BankIconSolidSharp,
    "thin": BankIconThinSharp,
  },
  "sharp-duotone": {
    "light": BankIconLightSharpDuotone,
    "regular": BankIconRegularSharpDuotone,
    "solid": BankIconSolidSharpDuotone,
    "thin": BankIconThinSharpDuotone,
  },
};

export const BankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
