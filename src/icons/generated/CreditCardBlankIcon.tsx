import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CreditCardBlankIconLight as CreditCardBlankIconLightClassic, CreditCardBlankIconRegular as CreditCardBlankIconRegularClassic, CreditCardBlankIconSolid as CreditCardBlankIconSolidClassic, CreditCardBlankIconThin as CreditCardBlankIconThinClassic } from "../static/classic/c.js";
import { CreditCardBlankIconDefault as CreditCardBlankIconDefaultDuotone, CreditCardBlankIconLight as CreditCardBlankIconLightDuotone, CreditCardBlankIconRegular as CreditCardBlankIconRegularDuotone, CreditCardBlankIconThin as CreditCardBlankIconThinDuotone } from "../static/duotone/c.js";
import { CreditCardBlankIconLight as CreditCardBlankIconLightSharp, CreditCardBlankIconRegular as CreditCardBlankIconRegularSharp, CreditCardBlankIconSolid as CreditCardBlankIconSolidSharp, CreditCardBlankIconThin as CreditCardBlankIconThinSharp } from "../static/sharp/c.js";
import { CreditCardBlankIconLight as CreditCardBlankIconLightSharpDuotone, CreditCardBlankIconRegular as CreditCardBlankIconRegularSharpDuotone, CreditCardBlankIconSolid as CreditCardBlankIconSolidSharpDuotone, CreditCardBlankIconThin as CreditCardBlankIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CreditCardBlankIconLightClassic,
    "regular": CreditCardBlankIconRegularClassic,
    "solid": CreditCardBlankIconSolidClassic,
    "thin": CreditCardBlankIconThinClassic,
  },
  "duotone": {
    "default": CreditCardBlankIconDefaultDuotone,
    "light": CreditCardBlankIconLightDuotone,
    "regular": CreditCardBlankIconRegularDuotone,
    "thin": CreditCardBlankIconThinDuotone,
  },
  "sharp": {
    "light": CreditCardBlankIconLightSharp,
    "regular": CreditCardBlankIconRegularSharp,
    "solid": CreditCardBlankIconSolidSharp,
    "thin": CreditCardBlankIconThinSharp,
  },
  "sharp-duotone": {
    "light": CreditCardBlankIconLightSharpDuotone,
    "regular": CreditCardBlankIconRegularSharpDuotone,
    "solid": CreditCardBlankIconSolidSharpDuotone,
    "thin": CreditCardBlankIconThinSharpDuotone,
  },
};

export const CreditCardBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
