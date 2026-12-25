import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderInnerIconLight as BorderInnerIconLightClassic, BorderInnerIconRegular as BorderInnerIconRegularClassic, BorderInnerIconSolid as BorderInnerIconSolidClassic, BorderInnerIconThin as BorderInnerIconThinClassic } from "../static/classic/b.js";
import { BorderInnerIconDefault as BorderInnerIconDefaultDuotone, BorderInnerIconLight as BorderInnerIconLightDuotone, BorderInnerIconRegular as BorderInnerIconRegularDuotone, BorderInnerIconThin as BorderInnerIconThinDuotone } from "../static/duotone/b.js";
import { BorderInnerIconLight as BorderInnerIconLightSharp, BorderInnerIconRegular as BorderInnerIconRegularSharp, BorderInnerIconSolid as BorderInnerIconSolidSharp, BorderInnerIconThin as BorderInnerIconThinSharp } from "../static/sharp/b.js";
import { BorderInnerIconLight as BorderInnerIconLightSharpDuotone, BorderInnerIconRegular as BorderInnerIconRegularSharpDuotone, BorderInnerIconSolid as BorderInnerIconSolidSharpDuotone, BorderInnerIconThin as BorderInnerIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderInnerIconLightClassic,
    "regular": BorderInnerIconRegularClassic,
    "solid": BorderInnerIconSolidClassic,
    "thin": BorderInnerIconThinClassic,
  },
  "duotone": {
    "default": BorderInnerIconDefaultDuotone,
    "light": BorderInnerIconLightDuotone,
    "regular": BorderInnerIconRegularDuotone,
    "thin": BorderInnerIconThinDuotone,
  },
  "sharp": {
    "light": BorderInnerIconLightSharp,
    "regular": BorderInnerIconRegularSharp,
    "solid": BorderInnerIconSolidSharp,
    "thin": BorderInnerIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderInnerIconLightSharpDuotone,
    "regular": BorderInnerIconRegularSharpDuotone,
    "solid": BorderInnerIconSolidSharpDuotone,
    "thin": BorderInnerIconThinSharpDuotone,
  },
};

export const BorderInnerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
