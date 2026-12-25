import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderOuterIconLight as BorderOuterIconLightClassic, BorderOuterIconRegular as BorderOuterIconRegularClassic, BorderOuterIconSolid as BorderOuterIconSolidClassic, BorderOuterIconThin as BorderOuterIconThinClassic } from "../static/classic/b.js";
import { BorderOuterIconDefault as BorderOuterIconDefaultDuotone, BorderOuterIconLight as BorderOuterIconLightDuotone, BorderOuterIconRegular as BorderOuterIconRegularDuotone, BorderOuterIconThin as BorderOuterIconThinDuotone } from "../static/duotone/b.js";
import { BorderOuterIconLight as BorderOuterIconLightSharp, BorderOuterIconRegular as BorderOuterIconRegularSharp, BorderOuterIconSolid as BorderOuterIconSolidSharp, BorderOuterIconThin as BorderOuterIconThinSharp } from "../static/sharp/b.js";
import { BorderOuterIconLight as BorderOuterIconLightSharpDuotone, BorderOuterIconRegular as BorderOuterIconRegularSharpDuotone, BorderOuterIconSolid as BorderOuterIconSolidSharpDuotone, BorderOuterIconThin as BorderOuterIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderOuterIconLightClassic,
    "regular": BorderOuterIconRegularClassic,
    "solid": BorderOuterIconSolidClassic,
    "thin": BorderOuterIconThinClassic,
  },
  "duotone": {
    "default": BorderOuterIconDefaultDuotone,
    "light": BorderOuterIconLightDuotone,
    "regular": BorderOuterIconRegularDuotone,
    "thin": BorderOuterIconThinDuotone,
  },
  "sharp": {
    "light": BorderOuterIconLightSharp,
    "regular": BorderOuterIconRegularSharp,
    "solid": BorderOuterIconSolidSharp,
    "thin": BorderOuterIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderOuterIconLightSharpDuotone,
    "regular": BorderOuterIconRegularSharpDuotone,
    "solid": BorderOuterIconSolidSharpDuotone,
    "thin": BorderOuterIconThinSharpDuotone,
  },
};

export const BorderOuterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
