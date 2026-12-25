import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ColonIconLight as ColonIconLightClassic, ColonIconRegular as ColonIconRegularClassic, ColonIconSolid as ColonIconSolidClassic, ColonIconThin as ColonIconThinClassic } from "../static/classic/c.js";
import { ColonIconDefault as ColonIconDefaultDuotone, ColonIconLight as ColonIconLightDuotone, ColonIconRegular as ColonIconRegularDuotone, ColonIconThin as ColonIconThinDuotone } from "../static/duotone/c.js";
import { ColonIconLight as ColonIconLightSharp, ColonIconRegular as ColonIconRegularSharp, ColonIconSolid as ColonIconSolidSharp, ColonIconThin as ColonIconThinSharp } from "../static/sharp/c.js";
import { ColonIconLight as ColonIconLightSharpDuotone, ColonIconRegular as ColonIconRegularSharpDuotone, ColonIconSolid as ColonIconSolidSharpDuotone, ColonIconThin as ColonIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ColonIconLightClassic,
    "regular": ColonIconRegularClassic,
    "solid": ColonIconSolidClassic,
    "thin": ColonIconThinClassic,
  },
  "duotone": {
    "default": ColonIconDefaultDuotone,
    "light": ColonIconLightDuotone,
    "regular": ColonIconRegularDuotone,
    "thin": ColonIconThinDuotone,
  },
  "sharp": {
    "light": ColonIconLightSharp,
    "regular": ColonIconRegularSharp,
    "solid": ColonIconSolidSharp,
    "thin": ColonIconThinSharp,
  },
  "sharp-duotone": {
    "light": ColonIconLightSharpDuotone,
    "regular": ColonIconRegularSharpDuotone,
    "solid": ColonIconSolidSharpDuotone,
    "thin": ColonIconThinSharpDuotone,
  },
};

export const ColonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
