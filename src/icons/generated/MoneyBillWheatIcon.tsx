import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyBillWheatIconLight as MoneyBillWheatIconLightClassic, MoneyBillWheatIconRegular as MoneyBillWheatIconRegularClassic, MoneyBillWheatIconSolid as MoneyBillWheatIconSolidClassic, MoneyBillWheatIconThin as MoneyBillWheatIconThinClassic } from "../static/classic/m.js";
import { MoneyBillWheatIconDefault as MoneyBillWheatIconDefaultDuotone, MoneyBillWheatIconLight as MoneyBillWheatIconLightDuotone, MoneyBillWheatIconRegular as MoneyBillWheatIconRegularDuotone, MoneyBillWheatIconThin as MoneyBillWheatIconThinDuotone } from "../static/duotone/m.js";
import { MoneyBillWheatIconLight as MoneyBillWheatIconLightSharp, MoneyBillWheatIconRegular as MoneyBillWheatIconRegularSharp, MoneyBillWheatIconSolid as MoneyBillWheatIconSolidSharp, MoneyBillWheatIconThin as MoneyBillWheatIconThinSharp } from "../static/sharp/m.js";
import { MoneyBillWheatIconLight as MoneyBillWheatIconLightSharpDuotone, MoneyBillWheatIconRegular as MoneyBillWheatIconRegularSharpDuotone, MoneyBillWheatIconSolid as MoneyBillWheatIconSolidSharpDuotone, MoneyBillWheatIconThin as MoneyBillWheatIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyBillWheatIconLightClassic,
    "regular": MoneyBillWheatIconRegularClassic,
    "solid": MoneyBillWheatIconSolidClassic,
    "thin": MoneyBillWheatIconThinClassic,
  },
  "duotone": {
    "default": MoneyBillWheatIconDefaultDuotone,
    "light": MoneyBillWheatIconLightDuotone,
    "regular": MoneyBillWheatIconRegularDuotone,
    "thin": MoneyBillWheatIconThinDuotone,
  },
  "sharp": {
    "light": MoneyBillWheatIconLightSharp,
    "regular": MoneyBillWheatIconRegularSharp,
    "solid": MoneyBillWheatIconSolidSharp,
    "thin": MoneyBillWheatIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyBillWheatIconLightSharpDuotone,
    "regular": MoneyBillWheatIconRegularSharpDuotone,
    "solid": MoneyBillWheatIconSolidSharpDuotone,
    "thin": MoneyBillWheatIconThinSharpDuotone,
  },
};

export const MoneyBillWheatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
