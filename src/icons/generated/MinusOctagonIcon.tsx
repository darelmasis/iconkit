import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MinusOctagonIconLight as MinusOctagonIconLightClassic, MinusOctagonIconRegular as MinusOctagonIconRegularClassic, MinusOctagonIconSolid as MinusOctagonIconSolidClassic, MinusOctagonIconThin as MinusOctagonIconThinClassic } from "../static/classic/m.js";
import { MinusOctagonIconDefault as MinusOctagonIconDefaultDuotone, MinusOctagonIconLight as MinusOctagonIconLightDuotone, MinusOctagonIconRegular as MinusOctagonIconRegularDuotone, MinusOctagonIconThin as MinusOctagonIconThinDuotone } from "../static/duotone/m.js";
import { MinusOctagonIconLight as MinusOctagonIconLightSharp, MinusOctagonIconRegular as MinusOctagonIconRegularSharp, MinusOctagonIconSolid as MinusOctagonIconSolidSharp, MinusOctagonIconThin as MinusOctagonIconThinSharp } from "../static/sharp/m.js";
import { MinusOctagonIconLight as MinusOctagonIconLightSharpDuotone, MinusOctagonIconRegular as MinusOctagonIconRegularSharpDuotone, MinusOctagonIconSolid as MinusOctagonIconSolidSharpDuotone, MinusOctagonIconThin as MinusOctagonIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MinusOctagonIconLightClassic,
    "regular": MinusOctagonIconRegularClassic,
    "solid": MinusOctagonIconSolidClassic,
    "thin": MinusOctagonIconThinClassic,
  },
  "duotone": {
    "default": MinusOctagonIconDefaultDuotone,
    "light": MinusOctagonIconLightDuotone,
    "regular": MinusOctagonIconRegularDuotone,
    "thin": MinusOctagonIconThinDuotone,
  },
  "sharp": {
    "light": MinusOctagonIconLightSharp,
    "regular": MinusOctagonIconRegularSharp,
    "solid": MinusOctagonIconSolidSharp,
    "thin": MinusOctagonIconThinSharp,
  },
  "sharp-duotone": {
    "light": MinusOctagonIconLightSharpDuotone,
    "regular": MinusOctagonIconRegularSharpDuotone,
    "solid": MinusOctagonIconSolidSharpDuotone,
    "thin": MinusOctagonIconThinSharpDuotone,
  },
};

export const MinusOctagonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
