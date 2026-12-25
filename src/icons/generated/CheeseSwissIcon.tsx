import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CheeseSwissIconLight as CheeseSwissIconLightClassic, CheeseSwissIconRegular as CheeseSwissIconRegularClassic, CheeseSwissIconSolid as CheeseSwissIconSolidClassic, CheeseSwissIconThin as CheeseSwissIconThinClassic } from "../static/classic/c.js";
import { CheeseSwissIconDefault as CheeseSwissIconDefaultDuotone, CheeseSwissIconLight as CheeseSwissIconLightDuotone, CheeseSwissIconRegular as CheeseSwissIconRegularDuotone, CheeseSwissIconThin as CheeseSwissIconThinDuotone } from "../static/duotone/c.js";
import { CheeseSwissIconLight as CheeseSwissIconLightSharp, CheeseSwissIconRegular as CheeseSwissIconRegularSharp, CheeseSwissIconSolid as CheeseSwissIconSolidSharp, CheeseSwissIconThin as CheeseSwissIconThinSharp } from "../static/sharp/c.js";
import { CheeseSwissIconLight as CheeseSwissIconLightSharpDuotone, CheeseSwissIconRegular as CheeseSwissIconRegularSharpDuotone, CheeseSwissIconSolid as CheeseSwissIconSolidSharpDuotone, CheeseSwissIconThin as CheeseSwissIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CheeseSwissIconLightClassic,
    "regular": CheeseSwissIconRegularClassic,
    "solid": CheeseSwissIconSolidClassic,
    "thin": CheeseSwissIconThinClassic,
  },
  "duotone": {
    "default": CheeseSwissIconDefaultDuotone,
    "light": CheeseSwissIconLightDuotone,
    "regular": CheeseSwissIconRegularDuotone,
    "thin": CheeseSwissIconThinDuotone,
  },
  "sharp": {
    "light": CheeseSwissIconLightSharp,
    "regular": CheeseSwissIconRegularSharp,
    "solid": CheeseSwissIconSolidSharp,
    "thin": CheeseSwissIconThinSharp,
  },
  "sharp-duotone": {
    "light": CheeseSwissIconLightSharpDuotone,
    "regular": CheeseSwissIconRegularSharpDuotone,
    "solid": CheeseSwissIconSolidSharpDuotone,
    "thin": CheeseSwissIconThinSharpDuotone,
  },
};

export const CheeseSwissIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
