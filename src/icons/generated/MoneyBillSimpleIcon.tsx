import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyBillSimpleIconLight as MoneyBillSimpleIconLightClassic, MoneyBillSimpleIconRegular as MoneyBillSimpleIconRegularClassic, MoneyBillSimpleIconSolid as MoneyBillSimpleIconSolidClassic, MoneyBillSimpleIconThin as MoneyBillSimpleIconThinClassic } from "../static/classic/m.js";
import { MoneyBillSimpleIconDefault as MoneyBillSimpleIconDefaultDuotone, MoneyBillSimpleIconLight as MoneyBillSimpleIconLightDuotone, MoneyBillSimpleIconRegular as MoneyBillSimpleIconRegularDuotone, MoneyBillSimpleIconThin as MoneyBillSimpleIconThinDuotone } from "../static/duotone/m.js";
import { MoneyBillSimpleIconLight as MoneyBillSimpleIconLightSharp, MoneyBillSimpleIconRegular as MoneyBillSimpleIconRegularSharp, MoneyBillSimpleIconSolid as MoneyBillSimpleIconSolidSharp, MoneyBillSimpleIconThin as MoneyBillSimpleIconThinSharp } from "../static/sharp/m.js";
import { MoneyBillSimpleIconLight as MoneyBillSimpleIconLightSharpDuotone, MoneyBillSimpleIconRegular as MoneyBillSimpleIconRegularSharpDuotone, MoneyBillSimpleIconSolid as MoneyBillSimpleIconSolidSharpDuotone, MoneyBillSimpleIconThin as MoneyBillSimpleIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyBillSimpleIconLightClassic,
    "regular": MoneyBillSimpleIconRegularClassic,
    "solid": MoneyBillSimpleIconSolidClassic,
    "thin": MoneyBillSimpleIconThinClassic,
  },
  "duotone": {
    "default": MoneyBillSimpleIconDefaultDuotone,
    "light": MoneyBillSimpleIconLightDuotone,
    "regular": MoneyBillSimpleIconRegularDuotone,
    "thin": MoneyBillSimpleIconThinDuotone,
  },
  "sharp": {
    "light": MoneyBillSimpleIconLightSharp,
    "regular": MoneyBillSimpleIconRegularSharp,
    "solid": MoneyBillSimpleIconSolidSharp,
    "thin": MoneyBillSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyBillSimpleIconLightSharpDuotone,
    "regular": MoneyBillSimpleIconRegularSharpDuotone,
    "solid": MoneyBillSimpleIconSolidSharpDuotone,
    "thin": MoneyBillSimpleIconThinSharpDuotone,
  },
};

export const MoneyBillSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
