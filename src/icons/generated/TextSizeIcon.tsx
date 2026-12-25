import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TextSizeIconLight as TextSizeIconLightClassic, TextSizeIconRegular as TextSizeIconRegularClassic, TextSizeIconSolid as TextSizeIconSolidClassic, TextSizeIconThin as TextSizeIconThinClassic } from "../static/classic/t.js";
import { TextSizeIconDefault as TextSizeIconDefaultDuotone, TextSizeIconLight as TextSizeIconLightDuotone, TextSizeIconRegular as TextSizeIconRegularDuotone, TextSizeIconThin as TextSizeIconThinDuotone } from "../static/duotone/t.js";
import { TextSizeIconLight as TextSizeIconLightSharp, TextSizeIconRegular as TextSizeIconRegularSharp, TextSizeIconSolid as TextSizeIconSolidSharp, TextSizeIconThin as TextSizeIconThinSharp } from "../static/sharp/t.js";
import { TextSizeIconLight as TextSizeIconLightSharpDuotone, TextSizeIconRegular as TextSizeIconRegularSharpDuotone, TextSizeIconSolid as TextSizeIconSolidSharpDuotone, TextSizeIconThin as TextSizeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TextSizeIconLightClassic,
    "regular": TextSizeIconRegularClassic,
    "solid": TextSizeIconSolidClassic,
    "thin": TextSizeIconThinClassic,
  },
  "duotone": {
    "default": TextSizeIconDefaultDuotone,
    "light": TextSizeIconLightDuotone,
    "regular": TextSizeIconRegularDuotone,
    "thin": TextSizeIconThinDuotone,
  },
  "sharp": {
    "light": TextSizeIconLightSharp,
    "regular": TextSizeIconRegularSharp,
    "solid": TextSizeIconSolidSharp,
    "thin": TextSizeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TextSizeIconLightSharpDuotone,
    "regular": TextSizeIconRegularSharpDuotone,
    "solid": TextSizeIconSolidSharpDuotone,
    "thin": TextSizeIconThinSharpDuotone,
  },
};

export const TextSizeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
