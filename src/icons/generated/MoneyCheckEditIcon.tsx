import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyCheckEditIconLight as MoneyCheckEditIconLightClassic, MoneyCheckEditIconRegular as MoneyCheckEditIconRegularClassic, MoneyCheckEditIconSolid as MoneyCheckEditIconSolidClassic, MoneyCheckEditIconThin as MoneyCheckEditIconThinClassic } from "../static/classic/m.js";
import { MoneyCheckEditIconDefault as MoneyCheckEditIconDefaultDuotone, MoneyCheckEditIconLight as MoneyCheckEditIconLightDuotone, MoneyCheckEditIconRegular as MoneyCheckEditIconRegularDuotone, MoneyCheckEditIconThin as MoneyCheckEditIconThinDuotone } from "../static/duotone/m.js";
import { MoneyCheckEditIconLight as MoneyCheckEditIconLightSharp, MoneyCheckEditIconRegular as MoneyCheckEditIconRegularSharp, MoneyCheckEditIconSolid as MoneyCheckEditIconSolidSharp, MoneyCheckEditIconThin as MoneyCheckEditIconThinSharp } from "../static/sharp/m.js";
import { MoneyCheckEditIconLight as MoneyCheckEditIconLightSharpDuotone, MoneyCheckEditIconRegular as MoneyCheckEditIconRegularSharpDuotone, MoneyCheckEditIconSolid as MoneyCheckEditIconSolidSharpDuotone, MoneyCheckEditIconThin as MoneyCheckEditIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyCheckEditIconLightClassic,
    "regular": MoneyCheckEditIconRegularClassic,
    "solid": MoneyCheckEditIconSolidClassic,
    "thin": MoneyCheckEditIconThinClassic,
  },
  "duotone": {
    "default": MoneyCheckEditIconDefaultDuotone,
    "light": MoneyCheckEditIconLightDuotone,
    "regular": MoneyCheckEditIconRegularDuotone,
    "thin": MoneyCheckEditIconThinDuotone,
  },
  "sharp": {
    "light": MoneyCheckEditIconLightSharp,
    "regular": MoneyCheckEditIconRegularSharp,
    "solid": MoneyCheckEditIconSolidSharp,
    "thin": MoneyCheckEditIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyCheckEditIconLightSharpDuotone,
    "regular": MoneyCheckEditIconRegularSharpDuotone,
    "solid": MoneyCheckEditIconSolidSharpDuotone,
    "thin": MoneyCheckEditIconThinSharpDuotone,
  },
};

export const MoneyCheckEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
