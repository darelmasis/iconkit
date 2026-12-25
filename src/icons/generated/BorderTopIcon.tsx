import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderTopIconLight as BorderTopIconLightClassic, BorderTopIconRegular as BorderTopIconRegularClassic, BorderTopIconSolid as BorderTopIconSolidClassic, BorderTopIconThin as BorderTopIconThinClassic } from "../static/classic/b.js";
import { BorderTopIconDefault as BorderTopIconDefaultDuotone, BorderTopIconLight as BorderTopIconLightDuotone, BorderTopIconRegular as BorderTopIconRegularDuotone, BorderTopIconThin as BorderTopIconThinDuotone } from "../static/duotone/b.js";
import { BorderTopIconLight as BorderTopIconLightSharp, BorderTopIconRegular as BorderTopIconRegularSharp, BorderTopIconSolid as BorderTopIconSolidSharp, BorderTopIconThin as BorderTopIconThinSharp } from "../static/sharp/b.js";
import { BorderTopIconLight as BorderTopIconLightSharpDuotone, BorderTopIconRegular as BorderTopIconRegularSharpDuotone, BorderTopIconSolid as BorderTopIconSolidSharpDuotone, BorderTopIconThin as BorderTopIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderTopIconLightClassic,
    "regular": BorderTopIconRegularClassic,
    "solid": BorderTopIconSolidClassic,
    "thin": BorderTopIconThinClassic,
  },
  "duotone": {
    "default": BorderTopIconDefaultDuotone,
    "light": BorderTopIconLightDuotone,
    "regular": BorderTopIconRegularDuotone,
    "thin": BorderTopIconThinDuotone,
  },
  "sharp": {
    "light": BorderTopIconLightSharp,
    "regular": BorderTopIconRegularSharp,
    "solid": BorderTopIconSolidSharp,
    "thin": BorderTopIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderTopIconLightSharpDuotone,
    "regular": BorderTopIconRegularSharpDuotone,
    "solid": BorderTopIconSolidSharpDuotone,
    "thin": BorderTopIconThinSharpDuotone,
  },
};

export const BorderTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
