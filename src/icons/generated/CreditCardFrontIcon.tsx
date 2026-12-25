import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CreditCardFrontIconLight as CreditCardFrontIconLightClassic, CreditCardFrontIconRegular as CreditCardFrontIconRegularClassic, CreditCardFrontIconSolid as CreditCardFrontIconSolidClassic, CreditCardFrontIconThin as CreditCardFrontIconThinClassic } from "../static/classic/c.js";
import { CreditCardFrontIconDefault as CreditCardFrontIconDefaultDuotone, CreditCardFrontIconLight as CreditCardFrontIconLightDuotone, CreditCardFrontIconRegular as CreditCardFrontIconRegularDuotone, CreditCardFrontIconThin as CreditCardFrontIconThinDuotone } from "../static/duotone/c.js";
import { CreditCardFrontIconLight as CreditCardFrontIconLightSharp, CreditCardFrontIconRegular as CreditCardFrontIconRegularSharp, CreditCardFrontIconSolid as CreditCardFrontIconSolidSharp, CreditCardFrontIconThin as CreditCardFrontIconThinSharp } from "../static/sharp/c.js";
import { CreditCardFrontIconLight as CreditCardFrontIconLightSharpDuotone, CreditCardFrontIconRegular as CreditCardFrontIconRegularSharpDuotone, CreditCardFrontIconSolid as CreditCardFrontIconSolidSharpDuotone, CreditCardFrontIconThin as CreditCardFrontIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CreditCardFrontIconLightClassic,
    "regular": CreditCardFrontIconRegularClassic,
    "solid": CreditCardFrontIconSolidClassic,
    "thin": CreditCardFrontIconThinClassic,
  },
  "duotone": {
    "default": CreditCardFrontIconDefaultDuotone,
    "light": CreditCardFrontIconLightDuotone,
    "regular": CreditCardFrontIconRegularDuotone,
    "thin": CreditCardFrontIconThinDuotone,
  },
  "sharp": {
    "light": CreditCardFrontIconLightSharp,
    "regular": CreditCardFrontIconRegularSharp,
    "solid": CreditCardFrontIconSolidSharp,
    "thin": CreditCardFrontIconThinSharp,
  },
  "sharp-duotone": {
    "light": CreditCardFrontIconLightSharpDuotone,
    "regular": CreditCardFrontIconRegularSharpDuotone,
    "solid": CreditCardFrontIconSolidSharpDuotone,
    "thin": CreditCardFrontIconThinSharpDuotone,
  },
};

export const CreditCardFrontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
