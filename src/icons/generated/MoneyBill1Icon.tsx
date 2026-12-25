import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyBill1IconLight as MoneyBill1IconLightClassic, MoneyBill1IconRegular as MoneyBill1IconRegularClassic, MoneyBill1IconSolid as MoneyBill1IconSolidClassic, MoneyBill1IconThin as MoneyBill1IconThinClassic } from "../static/classic/m.js";
import { MoneyBill1IconDefault as MoneyBill1IconDefaultDuotone, MoneyBill1IconLight as MoneyBill1IconLightDuotone, MoneyBill1IconRegular as MoneyBill1IconRegularDuotone, MoneyBill1IconThin as MoneyBill1IconThinDuotone } from "../static/duotone/m.js";
import { MoneyBill1IconLight as MoneyBill1IconLightSharp, MoneyBill1IconRegular as MoneyBill1IconRegularSharp, MoneyBill1IconSolid as MoneyBill1IconSolidSharp, MoneyBill1IconThin as MoneyBill1IconThinSharp } from "../static/sharp/m.js";
import { MoneyBill1IconLight as MoneyBill1IconLightSharpDuotone, MoneyBill1IconRegular as MoneyBill1IconRegularSharpDuotone, MoneyBill1IconSolid as MoneyBill1IconSolidSharpDuotone, MoneyBill1IconThin as MoneyBill1IconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyBill1IconLightClassic,
    "regular": MoneyBill1IconRegularClassic,
    "solid": MoneyBill1IconSolidClassic,
    "thin": MoneyBill1IconThinClassic,
  },
  "duotone": {
    "default": MoneyBill1IconDefaultDuotone,
    "light": MoneyBill1IconLightDuotone,
    "regular": MoneyBill1IconRegularDuotone,
    "thin": MoneyBill1IconThinDuotone,
  },
  "sharp": {
    "light": MoneyBill1IconLightSharp,
    "regular": MoneyBill1IconRegularSharp,
    "solid": MoneyBill1IconSolidSharp,
    "thin": MoneyBill1IconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyBill1IconLightSharpDuotone,
    "regular": MoneyBill1IconRegularSharpDuotone,
    "solid": MoneyBill1IconSolidSharpDuotone,
    "thin": MoneyBill1IconThinSharpDuotone,
  },
};

export const MoneyBill1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
