import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoneySimpleFromBracketIconLight as MoneySimpleFromBracketIconLightClassic, MoneySimpleFromBracketIconRegular as MoneySimpleFromBracketIconRegularClassic, MoneySimpleFromBracketIconSolid as MoneySimpleFromBracketIconSolidClassic, MoneySimpleFromBracketIconThin as MoneySimpleFromBracketIconThinClassic } from "../static/classic/m.js";
import { MoneySimpleFromBracketIconDefault as MoneySimpleFromBracketIconDefaultDuotone, MoneySimpleFromBracketIconLight as MoneySimpleFromBracketIconLightDuotone, MoneySimpleFromBracketIconRegular as MoneySimpleFromBracketIconRegularDuotone, MoneySimpleFromBracketIconThin as MoneySimpleFromBracketIconThinDuotone } from "../static/duotone/m.js";
import { MoneySimpleFromBracketIconLight as MoneySimpleFromBracketIconLightSharp, MoneySimpleFromBracketIconRegular as MoneySimpleFromBracketIconRegularSharp, MoneySimpleFromBracketIconSolid as MoneySimpleFromBracketIconSolidSharp, MoneySimpleFromBracketIconThin as MoneySimpleFromBracketIconThinSharp } from "../static/sharp/m.js";
import { MoneySimpleFromBracketIconLight as MoneySimpleFromBracketIconLightSharpDuotone, MoneySimpleFromBracketIconRegular as MoneySimpleFromBracketIconRegularSharpDuotone, MoneySimpleFromBracketIconSolid as MoneySimpleFromBracketIconSolidSharpDuotone, MoneySimpleFromBracketIconThin as MoneySimpleFromBracketIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoneySimpleFromBracketIconLightClassic,
    "regular": MoneySimpleFromBracketIconRegularClassic,
    "solid": MoneySimpleFromBracketIconSolidClassic,
    "thin": MoneySimpleFromBracketIconThinClassic,
  },
  "duotone": {
    "default": MoneySimpleFromBracketIconDefaultDuotone,
    "light": MoneySimpleFromBracketIconLightDuotone,
    "regular": MoneySimpleFromBracketIconRegularDuotone,
    "thin": MoneySimpleFromBracketIconThinDuotone,
  },
  "sharp": {
    "light": MoneySimpleFromBracketIconLightSharp,
    "regular": MoneySimpleFromBracketIconRegularSharp,
    "solid": MoneySimpleFromBracketIconSolidSharp,
    "thin": MoneySimpleFromBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoneySimpleFromBracketIconLightSharpDuotone,
    "regular": MoneySimpleFromBracketIconRegularSharpDuotone,
    "solid": MoneySimpleFromBracketIconSolidSharpDuotone,
    "thin": MoneySimpleFromBracketIconThinSharpDuotone,
  },
};

export const MoneySimpleFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
