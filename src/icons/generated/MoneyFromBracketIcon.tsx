import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneyFromBracketIconLight as MoneyFromBracketIconLightClassic, MoneyFromBracketIconRegular as MoneyFromBracketIconRegularClassic, MoneyFromBracketIconSolid as MoneyFromBracketIconSolidClassic, MoneyFromBracketIconThin as MoneyFromBracketIconThinClassic } from "../static/classic/m.js";
import { MoneyFromBracketIconDefault as MoneyFromBracketIconDefaultDuotone, MoneyFromBracketIconLight as MoneyFromBracketIconLightDuotone, MoneyFromBracketIconRegular as MoneyFromBracketIconRegularDuotone, MoneyFromBracketIconThin as MoneyFromBracketIconThinDuotone } from "../static/duotone/m.js";
import { MoneyFromBracketIconLight as MoneyFromBracketIconLightSharp, MoneyFromBracketIconRegular as MoneyFromBracketIconRegularSharp, MoneyFromBracketIconSolid as MoneyFromBracketIconSolidSharp, MoneyFromBracketIconThin as MoneyFromBracketIconThinSharp } from "../static/sharp/m.js";
import { MoneyFromBracketIconLight as MoneyFromBracketIconLightSharpDuotone, MoneyFromBracketIconRegular as MoneyFromBracketIconRegularSharpDuotone, MoneyFromBracketIconSolid as MoneyFromBracketIconSolidSharpDuotone, MoneyFromBracketIconThin as MoneyFromBracketIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneyFromBracketIconLightClassic,
    "regular": MoneyFromBracketIconRegularClassic,
    "solid": MoneyFromBracketIconSolidClassic,
    "thin": MoneyFromBracketIconThinClassic,
  },
  "duotone": {
    "default": MoneyFromBracketIconDefaultDuotone,
    "light": MoneyFromBracketIconLightDuotone,
    "regular": MoneyFromBracketIconRegularDuotone,
    "thin": MoneyFromBracketIconThinDuotone,
  },
  "sharp": {
    "light": MoneyFromBracketIconLightSharp,
    "regular": MoneyFromBracketIconRegularSharp,
    "solid": MoneyFromBracketIconSolidSharp,
    "thin": MoneyFromBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneyFromBracketIconLightSharpDuotone,
    "regular": MoneyFromBracketIconRegularSharpDuotone,
    "solid": MoneyFromBracketIconSolidSharpDuotone,
    "thin": MoneyFromBracketIconThinSharpDuotone,
  },
};

export const MoneyFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
