import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyCheckIconLight as MoneyCheckIconLightClassic, MoneyCheckIconRegular as MoneyCheckIconRegularClassic, MoneyCheckIconSolid as MoneyCheckIconSolidClassic, MoneyCheckIconThin as MoneyCheckIconThinClassic } from "../static/classic/m.js";
import { MoneyCheckIconDefault as MoneyCheckIconDefaultDuotone, MoneyCheckIconLight as MoneyCheckIconLightDuotone, MoneyCheckIconRegular as MoneyCheckIconRegularDuotone, MoneyCheckIconThin as MoneyCheckIconThinDuotone } from "../static/duotone/m.js";
import { MoneyCheckIconLight as MoneyCheckIconLightSharp, MoneyCheckIconRegular as MoneyCheckIconRegularSharp, MoneyCheckIconSolid as MoneyCheckIconSolidSharp, MoneyCheckIconThin as MoneyCheckIconThinSharp } from "../static/sharp/m.js";
import { MoneyCheckIconLight as MoneyCheckIconLightSharpDuotone, MoneyCheckIconRegular as MoneyCheckIconRegularSharpDuotone, MoneyCheckIconSolid as MoneyCheckIconSolidSharpDuotone, MoneyCheckIconThin as MoneyCheckIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyCheckIconLightClassic,
    "regular": MoneyCheckIconRegularClassic,
    "solid": MoneyCheckIconSolidClassic,
    "thin": MoneyCheckIconThinClassic,
  },
  "duotone": {
    "default": MoneyCheckIconDefaultDuotone,
    "light": MoneyCheckIconLightDuotone,
    "regular": MoneyCheckIconRegularDuotone,
    "thin": MoneyCheckIconThinDuotone,
  },
  "sharp": {
    "light": MoneyCheckIconLightSharp,
    "regular": MoneyCheckIconRegularSharp,
    "solid": MoneyCheckIconSolidSharp,
    "thin": MoneyCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyCheckIconLightSharpDuotone,
    "regular": MoneyCheckIconRegularSharpDuotone,
    "solid": MoneyCheckIconSolidSharpDuotone,
    "thin": MoneyCheckIconThinSharpDuotone,
  },
};

export const MoneyCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
