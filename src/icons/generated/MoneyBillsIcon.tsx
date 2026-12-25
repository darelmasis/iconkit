import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyBillsIconLight as MoneyBillsIconLightClassic, MoneyBillsIconRegular as MoneyBillsIconRegularClassic, MoneyBillsIconSolid as MoneyBillsIconSolidClassic, MoneyBillsIconThin as MoneyBillsIconThinClassic } from "../static/classic/m.js";
import { MoneyBillsIconDefault as MoneyBillsIconDefaultDuotone, MoneyBillsIconLight as MoneyBillsIconLightDuotone, MoneyBillsIconRegular as MoneyBillsIconRegularDuotone, MoneyBillsIconThin as MoneyBillsIconThinDuotone } from "../static/duotone/m.js";
import { MoneyBillsIconThin as MoneyBillsIconThinGraphite } from "../static/graphite/m.js";
import { MoneyBillsIconLight as MoneyBillsIconLightSharp, MoneyBillsIconRegular as MoneyBillsIconRegularSharp, MoneyBillsIconSolid as MoneyBillsIconSolidSharp, MoneyBillsIconThin as MoneyBillsIconThinSharp } from "../static/sharp/m.js";
import { MoneyBillsIconLight as MoneyBillsIconLightSharpDuotone, MoneyBillsIconRegular as MoneyBillsIconRegularSharpDuotone, MoneyBillsIconSolid as MoneyBillsIconSolidSharpDuotone, MoneyBillsIconThin as MoneyBillsIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MoneyBillsIconSolid as MoneyBillsIconSolidVellum } from "../static/vellum/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyBillsIconLightClassic,
    "regular": MoneyBillsIconRegularClassic,
    "solid": MoneyBillsIconSolidClassic,
    "thin": MoneyBillsIconThinClassic,
  },
  "duotone": {
    "default": MoneyBillsIconDefaultDuotone,
    "light": MoneyBillsIconLightDuotone,
    "regular": MoneyBillsIconRegularDuotone,
    "thin": MoneyBillsIconThinDuotone,
  },
  "graphite": {
    "thin": MoneyBillsIconThinGraphite,
  },
  "sharp": {
    "light": MoneyBillsIconLightSharp,
    "regular": MoneyBillsIconRegularSharp,
    "solid": MoneyBillsIconSolidSharp,
    "thin": MoneyBillsIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyBillsIconLightSharpDuotone,
    "regular": MoneyBillsIconRegularSharpDuotone,
    "solid": MoneyBillsIconSolidSharpDuotone,
    "thin": MoneyBillsIconThinSharpDuotone,
  },
  "vellum": {
    "solid": MoneyBillsIconSolidVellum,
  },
};

export const MoneyBillsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
