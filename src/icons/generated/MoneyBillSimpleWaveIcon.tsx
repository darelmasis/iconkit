import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyBillSimpleWaveIconLight as MoneyBillSimpleWaveIconLightClassic, MoneyBillSimpleWaveIconRegular as MoneyBillSimpleWaveIconRegularClassic, MoneyBillSimpleWaveIconSolid as MoneyBillSimpleWaveIconSolidClassic, MoneyBillSimpleWaveIconThin as MoneyBillSimpleWaveIconThinClassic } from "../static/classic/m.js";
import { MoneyBillSimpleWaveIconDefault as MoneyBillSimpleWaveIconDefaultDuotone, MoneyBillSimpleWaveIconLight as MoneyBillSimpleWaveIconLightDuotone, MoneyBillSimpleWaveIconRegular as MoneyBillSimpleWaveIconRegularDuotone, MoneyBillSimpleWaveIconThin as MoneyBillSimpleWaveIconThinDuotone } from "../static/duotone/m.js";
import { MoneyBillSimpleWaveIconLight as MoneyBillSimpleWaveIconLightSharp, MoneyBillSimpleWaveIconRegular as MoneyBillSimpleWaveIconRegularSharp, MoneyBillSimpleWaveIconSolid as MoneyBillSimpleWaveIconSolidSharp, MoneyBillSimpleWaveIconThin as MoneyBillSimpleWaveIconThinSharp } from "../static/sharp/m.js";
import { MoneyBillSimpleWaveIconLight as MoneyBillSimpleWaveIconLightSharpDuotone, MoneyBillSimpleWaveIconRegular as MoneyBillSimpleWaveIconRegularSharpDuotone, MoneyBillSimpleWaveIconSolid as MoneyBillSimpleWaveIconSolidSharpDuotone, MoneyBillSimpleWaveIconThin as MoneyBillSimpleWaveIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyBillSimpleWaveIconLightClassic,
    "regular": MoneyBillSimpleWaveIconRegularClassic,
    "solid": MoneyBillSimpleWaveIconSolidClassic,
    "thin": MoneyBillSimpleWaveIconThinClassic,
  },
  "duotone": {
    "default": MoneyBillSimpleWaveIconDefaultDuotone,
    "light": MoneyBillSimpleWaveIconLightDuotone,
    "regular": MoneyBillSimpleWaveIconRegularDuotone,
    "thin": MoneyBillSimpleWaveIconThinDuotone,
  },
  "sharp": {
    "light": MoneyBillSimpleWaveIconLightSharp,
    "regular": MoneyBillSimpleWaveIconRegularSharp,
    "solid": MoneyBillSimpleWaveIconSolidSharp,
    "thin": MoneyBillSimpleWaveIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyBillSimpleWaveIconLightSharpDuotone,
    "regular": MoneyBillSimpleWaveIconRegularSharpDuotone,
    "solid": MoneyBillSimpleWaveIconSolidSharpDuotone,
    "thin": MoneyBillSimpleWaveIconThinSharpDuotone,
  },
};

export const MoneyBillSimpleWaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
