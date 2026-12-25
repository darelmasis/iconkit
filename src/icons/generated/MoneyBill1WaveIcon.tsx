import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyBill1WaveIconLight as MoneyBill1WaveIconLightClassic, MoneyBill1WaveIconRegular as MoneyBill1WaveIconRegularClassic, MoneyBill1WaveIconSolid as MoneyBill1WaveIconSolidClassic, MoneyBill1WaveIconThin as MoneyBill1WaveIconThinClassic } from "../static/classic/m.js";
import { MoneyBill1WaveIconDefault as MoneyBill1WaveIconDefaultDuotone, MoneyBill1WaveIconLight as MoneyBill1WaveIconLightDuotone, MoneyBill1WaveIconRegular as MoneyBill1WaveIconRegularDuotone, MoneyBill1WaveIconThin as MoneyBill1WaveIconThinDuotone } from "../static/duotone/m.js";
import { MoneyBill1WaveIconLight as MoneyBill1WaveIconLightSharp, MoneyBill1WaveIconRegular as MoneyBill1WaveIconRegularSharp, MoneyBill1WaveIconSolid as MoneyBill1WaveIconSolidSharp, MoneyBill1WaveIconThin as MoneyBill1WaveIconThinSharp } from "../static/sharp/m.js";
import { MoneyBill1WaveIconLight as MoneyBill1WaveIconLightSharpDuotone, MoneyBill1WaveIconRegular as MoneyBill1WaveIconRegularSharpDuotone, MoneyBill1WaveIconSolid as MoneyBill1WaveIconSolidSharpDuotone, MoneyBill1WaveIconThin as MoneyBill1WaveIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyBill1WaveIconLightClassic,
    "regular": MoneyBill1WaveIconRegularClassic,
    "solid": MoneyBill1WaveIconSolidClassic,
    "thin": MoneyBill1WaveIconThinClassic,
  },
  "duotone": {
    "default": MoneyBill1WaveIconDefaultDuotone,
    "light": MoneyBill1WaveIconLightDuotone,
    "regular": MoneyBill1WaveIconRegularDuotone,
    "thin": MoneyBill1WaveIconThinDuotone,
  },
  "sharp": {
    "light": MoneyBill1WaveIconLightSharp,
    "regular": MoneyBill1WaveIconRegularSharp,
    "solid": MoneyBill1WaveIconSolidSharp,
    "thin": MoneyBill1WaveIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyBill1WaveIconLightSharpDuotone,
    "regular": MoneyBill1WaveIconRegularSharpDuotone,
    "solid": MoneyBill1WaveIconSolidSharpDuotone,
    "thin": MoneyBill1WaveIconThinSharpDuotone,
  },
};

export const MoneyBill1WaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
