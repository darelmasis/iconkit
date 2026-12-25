import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExchangeAltIconLight as ExchangeAltIconLightClassic, ExchangeAltIconRegular as ExchangeAltIconRegularClassic, ExchangeAltIconSolid as ExchangeAltIconSolidClassic, ExchangeAltIconThin as ExchangeAltIconThinClassic } from "../static/classic/e.js";
import { ExchangeAltIconDefault as ExchangeAltIconDefaultDuotone, ExchangeAltIconLight as ExchangeAltIconLightDuotone, ExchangeAltIconRegular as ExchangeAltIconRegularDuotone, ExchangeAltIconThin as ExchangeAltIconThinDuotone } from "../static/duotone/e.js";
import { ExchangeAltIconLight as ExchangeAltIconLightSharp, ExchangeAltIconRegular as ExchangeAltIconRegularSharp, ExchangeAltIconSolid as ExchangeAltIconSolidSharp, ExchangeAltIconThin as ExchangeAltIconThinSharp } from "../static/sharp/e.js";
import { ExchangeAltIconLight as ExchangeAltIconLightSharpDuotone, ExchangeAltIconRegular as ExchangeAltIconRegularSharpDuotone, ExchangeAltIconSolid as ExchangeAltIconSolidSharpDuotone, ExchangeAltIconThin as ExchangeAltIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExchangeAltIconLightClassic,
    "regular": ExchangeAltIconRegularClassic,
    "solid": ExchangeAltIconSolidClassic,
    "thin": ExchangeAltIconThinClassic,
  },
  "duotone": {
    "default": ExchangeAltIconDefaultDuotone,
    "light": ExchangeAltIconLightDuotone,
    "regular": ExchangeAltIconRegularDuotone,
    "thin": ExchangeAltIconThinDuotone,
  },
  "sharp": {
    "light": ExchangeAltIconLightSharp,
    "regular": ExchangeAltIconRegularSharp,
    "solid": ExchangeAltIconSolidSharp,
    "thin": ExchangeAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExchangeAltIconLightSharpDuotone,
    "regular": ExchangeAltIconRegularSharpDuotone,
    "solid": ExchangeAltIconSolidSharpDuotone,
    "thin": ExchangeAltIconThinSharpDuotone,
  },
};

export const ExchangeAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
