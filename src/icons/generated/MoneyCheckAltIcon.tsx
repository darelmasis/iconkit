import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyCheckAltIconLight as MoneyCheckAltIconLightClassic, MoneyCheckAltIconRegular as MoneyCheckAltIconRegularClassic, MoneyCheckAltIconSolid as MoneyCheckAltIconSolidClassic, MoneyCheckAltIconThin as MoneyCheckAltIconThinClassic } from "../static/classic/m.js";
import { MoneyCheckAltIconDefault as MoneyCheckAltIconDefaultDuotone, MoneyCheckAltIconLight as MoneyCheckAltIconLightDuotone, MoneyCheckAltIconRegular as MoneyCheckAltIconRegularDuotone, MoneyCheckAltIconThin as MoneyCheckAltIconThinDuotone } from "../static/duotone/m.js";
import { MoneyCheckAltIconLight as MoneyCheckAltIconLightSharp, MoneyCheckAltIconRegular as MoneyCheckAltIconRegularSharp, MoneyCheckAltIconSolid as MoneyCheckAltIconSolidSharp, MoneyCheckAltIconThin as MoneyCheckAltIconThinSharp } from "../static/sharp/m.js";
import { MoneyCheckAltIconLight as MoneyCheckAltIconLightSharpDuotone, MoneyCheckAltIconRegular as MoneyCheckAltIconRegularSharpDuotone, MoneyCheckAltIconSolid as MoneyCheckAltIconSolidSharpDuotone, MoneyCheckAltIconThin as MoneyCheckAltIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyCheckAltIconLightClassic,
    "regular": MoneyCheckAltIconRegularClassic,
    "solid": MoneyCheckAltIconSolidClassic,
    "thin": MoneyCheckAltIconThinClassic,
  },
  "duotone": {
    "default": MoneyCheckAltIconDefaultDuotone,
    "light": MoneyCheckAltIconLightDuotone,
    "regular": MoneyCheckAltIconRegularDuotone,
    "thin": MoneyCheckAltIconThinDuotone,
  },
  "sharp": {
    "light": MoneyCheckAltIconLightSharp,
    "regular": MoneyCheckAltIconRegularSharp,
    "solid": MoneyCheckAltIconSolidSharp,
    "thin": MoneyCheckAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyCheckAltIconLightSharpDuotone,
    "regular": MoneyCheckAltIconRegularSharpDuotone,
    "solid": MoneyCheckAltIconSolidSharpDuotone,
    "thin": MoneyCheckAltIconThinSharpDuotone,
  },
};

export const MoneyCheckAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
