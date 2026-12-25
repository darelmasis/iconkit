import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyBillsAltIconLight as MoneyBillsAltIconLightClassic, MoneyBillsAltIconRegular as MoneyBillsAltIconRegularClassic, MoneyBillsAltIconSolid as MoneyBillsAltIconSolidClassic, MoneyBillsAltIconThin as MoneyBillsAltIconThinClassic } from "../static/classic/m.js";
import { MoneyBillsAltIconDefault as MoneyBillsAltIconDefaultDuotone, MoneyBillsAltIconLight as MoneyBillsAltIconLightDuotone, MoneyBillsAltIconRegular as MoneyBillsAltIconRegularDuotone, MoneyBillsAltIconThin as MoneyBillsAltIconThinDuotone } from "../static/duotone/m.js";
import { MoneyBillsAltIconLight as MoneyBillsAltIconLightSharp, MoneyBillsAltIconRegular as MoneyBillsAltIconRegularSharp, MoneyBillsAltIconSolid as MoneyBillsAltIconSolidSharp, MoneyBillsAltIconThin as MoneyBillsAltIconThinSharp } from "../static/sharp/m.js";
import { MoneyBillsAltIconLight as MoneyBillsAltIconLightSharpDuotone, MoneyBillsAltIconRegular as MoneyBillsAltIconRegularSharpDuotone, MoneyBillsAltIconSolid as MoneyBillsAltIconSolidSharpDuotone, MoneyBillsAltIconThin as MoneyBillsAltIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyBillsAltIconLightClassic,
    "regular": MoneyBillsAltIconRegularClassic,
    "solid": MoneyBillsAltIconSolidClassic,
    "thin": MoneyBillsAltIconThinClassic,
  },
  "duotone": {
    "default": MoneyBillsAltIconDefaultDuotone,
    "light": MoneyBillsAltIconLightDuotone,
    "regular": MoneyBillsAltIconRegularDuotone,
    "thin": MoneyBillsAltIconThinDuotone,
  },
  "sharp": {
    "light": MoneyBillsAltIconLightSharp,
    "regular": MoneyBillsAltIconRegularSharp,
    "solid": MoneyBillsAltIconSolidSharp,
    "thin": MoneyBillsAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyBillsAltIconLightSharpDuotone,
    "regular": MoneyBillsAltIconRegularSharpDuotone,
    "solid": MoneyBillsAltIconSolidSharpDuotone,
    "thin": MoneyBillsAltIconThinSharpDuotone,
  },
};

export const MoneyBillsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
