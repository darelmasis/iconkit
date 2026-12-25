import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyBillTrendUpIconLight as MoneyBillTrendUpIconLightClassic, MoneyBillTrendUpIconRegular as MoneyBillTrendUpIconRegularClassic, MoneyBillTrendUpIconSolid as MoneyBillTrendUpIconSolidClassic, MoneyBillTrendUpIconThin as MoneyBillTrendUpIconThinClassic } from "../static/classic/m.js";
import { MoneyBillTrendUpIconDefault as MoneyBillTrendUpIconDefaultDuotone, MoneyBillTrendUpIconLight as MoneyBillTrendUpIconLightDuotone, MoneyBillTrendUpIconRegular as MoneyBillTrendUpIconRegularDuotone, MoneyBillTrendUpIconThin as MoneyBillTrendUpIconThinDuotone } from "../static/duotone/m.js";
import { MoneyBillTrendUpIconLight as MoneyBillTrendUpIconLightSharp, MoneyBillTrendUpIconRegular as MoneyBillTrendUpIconRegularSharp, MoneyBillTrendUpIconSolid as MoneyBillTrendUpIconSolidSharp, MoneyBillTrendUpIconThin as MoneyBillTrendUpIconThinSharp } from "../static/sharp/m.js";
import { MoneyBillTrendUpIconLight as MoneyBillTrendUpIconLightSharpDuotone, MoneyBillTrendUpIconRegular as MoneyBillTrendUpIconRegularSharpDuotone, MoneyBillTrendUpIconSolid as MoneyBillTrendUpIconSolidSharpDuotone, MoneyBillTrendUpIconThin as MoneyBillTrendUpIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyBillTrendUpIconLightClassic,
    "regular": MoneyBillTrendUpIconRegularClassic,
    "solid": MoneyBillTrendUpIconSolidClassic,
    "thin": MoneyBillTrendUpIconThinClassic,
  },
  "duotone": {
    "default": MoneyBillTrendUpIconDefaultDuotone,
    "light": MoneyBillTrendUpIconLightDuotone,
    "regular": MoneyBillTrendUpIconRegularDuotone,
    "thin": MoneyBillTrendUpIconThinDuotone,
  },
  "sharp": {
    "light": MoneyBillTrendUpIconLightSharp,
    "regular": MoneyBillTrendUpIconRegularSharp,
    "solid": MoneyBillTrendUpIconSolidSharp,
    "thin": MoneyBillTrendUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyBillTrendUpIconLightSharpDuotone,
    "regular": MoneyBillTrendUpIconRegularSharpDuotone,
    "solid": MoneyBillTrendUpIconSolidSharpDuotone,
    "thin": MoneyBillTrendUpIconThinSharpDuotone,
  },
};

export const MoneyBillTrendUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
