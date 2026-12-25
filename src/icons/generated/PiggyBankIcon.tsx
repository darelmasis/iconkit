import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PiggyBankIconLight as PiggyBankIconLightClassic, PiggyBankIconRegular as PiggyBankIconRegularClassic, PiggyBankIconSolid as PiggyBankIconSolidClassic, PiggyBankIconThin as PiggyBankIconThinClassic } from "../static/classic/p.js";
import { PiggyBankIconDefault as PiggyBankIconDefaultDuotone, PiggyBankIconLight as PiggyBankIconLightDuotone, PiggyBankIconRegular as PiggyBankIconRegularDuotone, PiggyBankIconThin as PiggyBankIconThinDuotone } from "../static/duotone/p.js";
import { PiggyBankIconLight as PiggyBankIconLightSharp, PiggyBankIconRegular as PiggyBankIconRegularSharp, PiggyBankIconSolid as PiggyBankIconSolidSharp, PiggyBankIconThin as PiggyBankIconThinSharp } from "../static/sharp/p.js";
import { PiggyBankIconLight as PiggyBankIconLightSharpDuotone, PiggyBankIconRegular as PiggyBankIconRegularSharpDuotone, PiggyBankIconSolid as PiggyBankIconSolidSharpDuotone, PiggyBankIconThin as PiggyBankIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PiggyBankIconLightClassic,
    "regular": PiggyBankIconRegularClassic,
    "solid": PiggyBankIconSolidClassic,
    "thin": PiggyBankIconThinClassic,
  },
  "duotone": {
    "default": PiggyBankIconDefaultDuotone,
    "light": PiggyBankIconLightDuotone,
    "regular": PiggyBankIconRegularDuotone,
    "thin": PiggyBankIconThinDuotone,
  },
  "sharp": {
    "light": PiggyBankIconLightSharp,
    "regular": PiggyBankIconRegularSharp,
    "solid": PiggyBankIconSolidSharp,
    "thin": PiggyBankIconThinSharp,
  },
  "sharp-duotone": {
    "light": PiggyBankIconLightSharpDuotone,
    "regular": PiggyBankIconRegularSharpDuotone,
    "solid": PiggyBankIconSolidSharpDuotone,
    "thin": PiggyBankIconThinSharpDuotone,
  },
};

export const PiggyBankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
