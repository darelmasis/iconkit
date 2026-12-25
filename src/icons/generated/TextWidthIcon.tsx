import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TextWidthIconLight as TextWidthIconLightClassic, TextWidthIconRegular as TextWidthIconRegularClassic, TextWidthIconSolid as TextWidthIconSolidClassic, TextWidthIconThin as TextWidthIconThinClassic } from "../static/classic/t.js";
import { TextWidthIconDefault as TextWidthIconDefaultDuotone, TextWidthIconLight as TextWidthIconLightDuotone, TextWidthIconRegular as TextWidthIconRegularDuotone, TextWidthIconThin as TextWidthIconThinDuotone } from "../static/duotone/t.js";
import { TextWidthIconLight as TextWidthIconLightSharp, TextWidthIconRegular as TextWidthIconRegularSharp, TextWidthIconSolid as TextWidthIconSolidSharp, TextWidthIconThin as TextWidthIconThinSharp } from "../static/sharp/t.js";
import { TextWidthIconLight as TextWidthIconLightSharpDuotone, TextWidthIconRegular as TextWidthIconRegularSharpDuotone, TextWidthIconSolid as TextWidthIconSolidSharpDuotone, TextWidthIconThin as TextWidthIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TextWidthIconLightClassic,
    "regular": TextWidthIconRegularClassic,
    "solid": TextWidthIconSolidClassic,
    "thin": TextWidthIconThinClassic,
  },
  "duotone": {
    "default": TextWidthIconDefaultDuotone,
    "light": TextWidthIconLightDuotone,
    "regular": TextWidthIconRegularDuotone,
    "thin": TextWidthIconThinDuotone,
  },
  "sharp": {
    "light": TextWidthIconLightSharp,
    "regular": TextWidthIconRegularSharp,
    "solid": TextWidthIconSolidSharp,
    "thin": TextWidthIconThinSharp,
  },
  "sharp-duotone": {
    "light": TextWidthIconLightSharpDuotone,
    "regular": TextWidthIconRegularSharpDuotone,
    "solid": TextWidthIconSolidSharpDuotone,
    "thin": TextWidthIconThinSharpDuotone,
  },
};

export const TextWidthIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
