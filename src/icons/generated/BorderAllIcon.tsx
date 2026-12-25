import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderAllIconLight as BorderAllIconLightClassic, BorderAllIconRegular as BorderAllIconRegularClassic, BorderAllIconSolid as BorderAllIconSolidClassic, BorderAllIconThin as BorderAllIconThinClassic } from "../static/classic/b.js";
import { BorderAllIconDefault as BorderAllIconDefaultDuotone, BorderAllIconLight as BorderAllIconLightDuotone, BorderAllIconRegular as BorderAllIconRegularDuotone, BorderAllIconThin as BorderAllIconThinDuotone } from "../static/duotone/b.js";
import { BorderAllIconLight as BorderAllIconLightSharp, BorderAllIconRegular as BorderAllIconRegularSharp, BorderAllIconSolid as BorderAllIconSolidSharp, BorderAllIconThin as BorderAllIconThinSharp } from "../static/sharp/b.js";
import { BorderAllIconLight as BorderAllIconLightSharpDuotone, BorderAllIconRegular as BorderAllIconRegularSharpDuotone, BorderAllIconSolid as BorderAllIconSolidSharpDuotone, BorderAllIconThin as BorderAllIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderAllIconLightClassic,
    "regular": BorderAllIconRegularClassic,
    "solid": BorderAllIconSolidClassic,
    "thin": BorderAllIconThinClassic,
  },
  "duotone": {
    "default": BorderAllIconDefaultDuotone,
    "light": BorderAllIconLightDuotone,
    "regular": BorderAllIconRegularDuotone,
    "thin": BorderAllIconThinDuotone,
  },
  "sharp": {
    "light": BorderAllIconLightSharp,
    "regular": BorderAllIconRegularSharp,
    "solid": BorderAllIconSolidSharp,
    "thin": BorderAllIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderAllIconLightSharpDuotone,
    "regular": BorderAllIconRegularSharpDuotone,
    "solid": BorderAllIconSolidSharpDuotone,
    "thin": BorderAllIconThinSharpDuotone,
  },
};

export const BorderAllIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
