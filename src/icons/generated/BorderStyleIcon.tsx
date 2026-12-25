import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderStyleIconLight as BorderStyleIconLightClassic, BorderStyleIconRegular as BorderStyleIconRegularClassic, BorderStyleIconSolid as BorderStyleIconSolidClassic, BorderStyleIconThin as BorderStyleIconThinClassic } from "../static/classic/b.js";
import { BorderStyleIconDefault as BorderStyleIconDefaultDuotone, BorderStyleIconLight as BorderStyleIconLightDuotone, BorderStyleIconRegular as BorderStyleIconRegularDuotone, BorderStyleIconThin as BorderStyleIconThinDuotone } from "../static/duotone/b.js";
import { BorderStyleIconLight as BorderStyleIconLightSharp, BorderStyleIconRegular as BorderStyleIconRegularSharp, BorderStyleIconSolid as BorderStyleIconSolidSharp, BorderStyleIconThin as BorderStyleIconThinSharp } from "../static/sharp/b.js";
import { BorderStyleIconLight as BorderStyleIconLightSharpDuotone, BorderStyleIconRegular as BorderStyleIconRegularSharpDuotone, BorderStyleIconSolid as BorderStyleIconSolidSharpDuotone, BorderStyleIconThin as BorderStyleIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderStyleIconLightClassic,
    "regular": BorderStyleIconRegularClassic,
    "solid": BorderStyleIconSolidClassic,
    "thin": BorderStyleIconThinClassic,
  },
  "duotone": {
    "default": BorderStyleIconDefaultDuotone,
    "light": BorderStyleIconLightDuotone,
    "regular": BorderStyleIconRegularDuotone,
    "thin": BorderStyleIconThinDuotone,
  },
  "sharp": {
    "light": BorderStyleIconLightSharp,
    "regular": BorderStyleIconRegularSharp,
    "solid": BorderStyleIconSolidSharp,
    "thin": BorderStyleIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderStyleIconLightSharpDuotone,
    "regular": BorderStyleIconRegularSharpDuotone,
    "solid": BorderStyleIconSolidSharpDuotone,
    "thin": BorderStyleIconThinSharpDuotone,
  },
};

export const BorderStyleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
