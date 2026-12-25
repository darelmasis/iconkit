import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TextHeightIconLight as TextHeightIconLightClassic, TextHeightIconRegular as TextHeightIconRegularClassic, TextHeightIconSolid as TextHeightIconSolidClassic, TextHeightIconThin as TextHeightIconThinClassic } from "../static/classic/t.js";
import { TextHeightIconDefault as TextHeightIconDefaultDuotone, TextHeightIconLight as TextHeightIconLightDuotone, TextHeightIconRegular as TextHeightIconRegularDuotone, TextHeightIconThin as TextHeightIconThinDuotone } from "../static/duotone/t.js";
import { TextHeightIconLight as TextHeightIconLightSharp, TextHeightIconRegular as TextHeightIconRegularSharp, TextHeightIconSolid as TextHeightIconSolidSharp, TextHeightIconThin as TextHeightIconThinSharp } from "../static/sharp/t.js";
import { TextHeightIconLight as TextHeightIconLightSharpDuotone, TextHeightIconRegular as TextHeightIconRegularSharpDuotone, TextHeightIconSolid as TextHeightIconSolidSharpDuotone, TextHeightIconThin as TextHeightIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TextHeightIconLightClassic,
    "regular": TextHeightIconRegularClassic,
    "solid": TextHeightIconSolidClassic,
    "thin": TextHeightIconThinClassic,
  },
  "duotone": {
    "default": TextHeightIconDefaultDuotone,
    "light": TextHeightIconLightDuotone,
    "regular": TextHeightIconRegularDuotone,
    "thin": TextHeightIconThinDuotone,
  },
  "sharp": {
    "light": TextHeightIconLightSharp,
    "regular": TextHeightIconRegularSharp,
    "solid": TextHeightIconSolidSharp,
    "thin": TextHeightIconThinSharp,
  },
  "sharp-duotone": {
    "light": TextHeightIconLightSharpDuotone,
    "regular": TextHeightIconRegularSharpDuotone,
    "solid": TextHeightIconSolidSharpDuotone,
    "thin": TextHeightIconThinSharpDuotone,
  },
};

export const TextHeightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
