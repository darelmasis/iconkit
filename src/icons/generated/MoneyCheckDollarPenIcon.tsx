import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyCheckDollarPenIconLight as MoneyCheckDollarPenIconLightClassic, MoneyCheckDollarPenIconRegular as MoneyCheckDollarPenIconRegularClassic, MoneyCheckDollarPenIconSolid as MoneyCheckDollarPenIconSolidClassic, MoneyCheckDollarPenIconThin as MoneyCheckDollarPenIconThinClassic } from "../static/classic/m.js";
import { MoneyCheckDollarPenIconDefault as MoneyCheckDollarPenIconDefaultDuotone, MoneyCheckDollarPenIconLight as MoneyCheckDollarPenIconLightDuotone, MoneyCheckDollarPenIconRegular as MoneyCheckDollarPenIconRegularDuotone, MoneyCheckDollarPenIconThin as MoneyCheckDollarPenIconThinDuotone } from "../static/duotone/m.js";
import { MoneyCheckDollarPenIconLight as MoneyCheckDollarPenIconLightSharp, MoneyCheckDollarPenIconRegular as MoneyCheckDollarPenIconRegularSharp, MoneyCheckDollarPenIconSolid as MoneyCheckDollarPenIconSolidSharp, MoneyCheckDollarPenIconThin as MoneyCheckDollarPenIconThinSharp } from "../static/sharp/m.js";
import { MoneyCheckDollarPenIconLight as MoneyCheckDollarPenIconLightSharpDuotone, MoneyCheckDollarPenIconRegular as MoneyCheckDollarPenIconRegularSharpDuotone, MoneyCheckDollarPenIconSolid as MoneyCheckDollarPenIconSolidSharpDuotone, MoneyCheckDollarPenIconThin as MoneyCheckDollarPenIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyCheckDollarPenIconLightClassic,
    "regular": MoneyCheckDollarPenIconRegularClassic,
    "solid": MoneyCheckDollarPenIconSolidClassic,
    "thin": MoneyCheckDollarPenIconThinClassic,
  },
  "duotone": {
    "default": MoneyCheckDollarPenIconDefaultDuotone,
    "light": MoneyCheckDollarPenIconLightDuotone,
    "regular": MoneyCheckDollarPenIconRegularDuotone,
    "thin": MoneyCheckDollarPenIconThinDuotone,
  },
  "sharp": {
    "light": MoneyCheckDollarPenIconLightSharp,
    "regular": MoneyCheckDollarPenIconRegularSharp,
    "solid": MoneyCheckDollarPenIconSolidSharp,
    "thin": MoneyCheckDollarPenIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyCheckDollarPenIconLightSharpDuotone,
    "regular": MoneyCheckDollarPenIconRegularSharpDuotone,
    "solid": MoneyCheckDollarPenIconSolidSharpDuotone,
    "thin": MoneyCheckDollarPenIconThinSharpDuotone,
  },
};

export const MoneyCheckDollarPenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
