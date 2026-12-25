import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyBillTransferIconLight as MoneyBillTransferIconLightClassic, MoneyBillTransferIconRegular as MoneyBillTransferIconRegularClassic, MoneyBillTransferIconSolid as MoneyBillTransferIconSolidClassic, MoneyBillTransferIconThin as MoneyBillTransferIconThinClassic } from "../static/classic/m.js";
import { MoneyBillTransferIconDefault as MoneyBillTransferIconDefaultDuotone, MoneyBillTransferIconLight as MoneyBillTransferIconLightDuotone, MoneyBillTransferIconRegular as MoneyBillTransferIconRegularDuotone, MoneyBillTransferIconThin as MoneyBillTransferIconThinDuotone } from "../static/duotone/m.js";
import { MoneyBillTransferIconLight as MoneyBillTransferIconLightSharp, MoneyBillTransferIconRegular as MoneyBillTransferIconRegularSharp, MoneyBillTransferIconSolid as MoneyBillTransferIconSolidSharp, MoneyBillTransferIconThin as MoneyBillTransferIconThinSharp } from "../static/sharp/m.js";
import { MoneyBillTransferIconLight as MoneyBillTransferIconLightSharpDuotone, MoneyBillTransferIconRegular as MoneyBillTransferIconRegularSharpDuotone, MoneyBillTransferIconSolid as MoneyBillTransferIconSolidSharpDuotone, MoneyBillTransferIconThin as MoneyBillTransferIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyBillTransferIconLightClassic,
    "regular": MoneyBillTransferIconRegularClassic,
    "solid": MoneyBillTransferIconSolidClassic,
    "thin": MoneyBillTransferIconThinClassic,
  },
  "duotone": {
    "default": MoneyBillTransferIconDefaultDuotone,
    "light": MoneyBillTransferIconLightDuotone,
    "regular": MoneyBillTransferIconRegularDuotone,
    "thin": MoneyBillTransferIconThinDuotone,
  },
  "sharp": {
    "light": MoneyBillTransferIconLightSharp,
    "regular": MoneyBillTransferIconRegularSharp,
    "solid": MoneyBillTransferIconSolidSharp,
    "thin": MoneyBillTransferIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyBillTransferIconLightSharpDuotone,
    "regular": MoneyBillTransferIconRegularSharpDuotone,
    "solid": MoneyBillTransferIconSolidSharpDuotone,
    "thin": MoneyBillTransferIconThinSharpDuotone,
  },
};

export const MoneyBillTransferIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
