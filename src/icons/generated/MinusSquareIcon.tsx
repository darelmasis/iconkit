import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MinusSquareIconLight as MinusSquareIconLightClassic, MinusSquareIconRegular as MinusSquareIconRegularClassic, MinusSquareIconSolid as MinusSquareIconSolidClassic, MinusSquareIconThin as MinusSquareIconThinClassic } from "../static/classic/m.js";
import { MinusSquareIconDefault as MinusSquareIconDefaultDuotone, MinusSquareIconLight as MinusSquareIconLightDuotone, MinusSquareIconRegular as MinusSquareIconRegularDuotone, MinusSquareIconThin as MinusSquareIconThinDuotone } from "../static/duotone/m.js";
import { MinusSquareIconLight as MinusSquareIconLightSharp, MinusSquareIconRegular as MinusSquareIconRegularSharp, MinusSquareIconSolid as MinusSquareIconSolidSharp, MinusSquareIconThin as MinusSquareIconThinSharp } from "../static/sharp/m.js";
import { MinusSquareIconLight as MinusSquareIconLightSharpDuotone, MinusSquareIconRegular as MinusSquareIconRegularSharpDuotone, MinusSquareIconSolid as MinusSquareIconSolidSharpDuotone, MinusSquareIconThin as MinusSquareIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MinusSquareIconLightClassic,
    "regular": MinusSquareIconRegularClassic,
    "solid": MinusSquareIconSolidClassic,
    "thin": MinusSquareIconThinClassic,
  },
  "duotone": {
    "default": MinusSquareIconDefaultDuotone,
    "light": MinusSquareIconLightDuotone,
    "regular": MinusSquareIconRegularDuotone,
    "thin": MinusSquareIconThinDuotone,
  },
  "sharp": {
    "light": MinusSquareIconLightSharp,
    "regular": MinusSquareIconRegularSharp,
    "solid": MinusSquareIconSolidSharp,
    "thin": MinusSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": MinusSquareIconLightSharpDuotone,
    "regular": MinusSquareIconRegularSharpDuotone,
    "solid": MinusSquareIconSolidSharpDuotone,
    "thin": MinusSquareIconThinSharpDuotone,
  },
};

export const MinusSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
