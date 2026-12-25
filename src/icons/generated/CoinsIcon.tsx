import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoinsIconLight as CoinsIconLightClassic, CoinsIconRegular as CoinsIconRegularClassic, CoinsIconSolid as CoinsIconSolidClassic, CoinsIconThin as CoinsIconThinClassic } from "../static/classic/c.js";
import { CoinsIconDefault as CoinsIconDefaultDuotone, CoinsIconLight as CoinsIconLightDuotone, CoinsIconRegular as CoinsIconRegularDuotone, CoinsIconThin as CoinsIconThinDuotone } from "../static/duotone/c.js";
import { CoinsIconLight as CoinsIconLightSharp, CoinsIconRegular as CoinsIconRegularSharp, CoinsIconSolid as CoinsIconSolidSharp, CoinsIconThin as CoinsIconThinSharp } from "../static/sharp/c.js";
import { CoinsIconLight as CoinsIconLightSharpDuotone, CoinsIconRegular as CoinsIconRegularSharpDuotone, CoinsIconSolid as CoinsIconSolidSharpDuotone, CoinsIconThin as CoinsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoinsIconLightClassic,
    "regular": CoinsIconRegularClassic,
    "solid": CoinsIconSolidClassic,
    "thin": CoinsIconThinClassic,
  },
  "duotone": {
    "default": CoinsIconDefaultDuotone,
    "light": CoinsIconLightDuotone,
    "regular": CoinsIconRegularDuotone,
    "thin": CoinsIconThinDuotone,
  },
  "sharp": {
    "light": CoinsIconLightSharp,
    "regular": CoinsIconRegularSharp,
    "solid": CoinsIconSolidSharp,
    "thin": CoinsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoinsIconLightSharpDuotone,
    "regular": CoinsIconRegularSharpDuotone,
    "solid": CoinsIconSolidSharpDuotone,
    "thin": CoinsIconThinSharpDuotone,
  },
};

export const CoinsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
