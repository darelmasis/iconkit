import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderBottomRightIconLight as BorderBottomRightIconLightClassic, BorderBottomRightIconRegular as BorderBottomRightIconRegularClassic, BorderBottomRightIconSolid as BorderBottomRightIconSolidClassic, BorderBottomRightIconThin as BorderBottomRightIconThinClassic } from "../static/classic/b.js";
import { BorderBottomRightIconDefault as BorderBottomRightIconDefaultDuotone, BorderBottomRightIconLight as BorderBottomRightIconLightDuotone, BorderBottomRightIconRegular as BorderBottomRightIconRegularDuotone, BorderBottomRightIconThin as BorderBottomRightIconThinDuotone } from "../static/duotone/b.js";
import { BorderBottomRightIconLight as BorderBottomRightIconLightSharp, BorderBottomRightIconRegular as BorderBottomRightIconRegularSharp, BorderBottomRightIconSolid as BorderBottomRightIconSolidSharp, BorderBottomRightIconThin as BorderBottomRightIconThinSharp } from "../static/sharp/b.js";
import { BorderBottomRightIconLight as BorderBottomRightIconLightSharpDuotone, BorderBottomRightIconRegular as BorderBottomRightIconRegularSharpDuotone, BorderBottomRightIconSolid as BorderBottomRightIconSolidSharpDuotone, BorderBottomRightIconThin as BorderBottomRightIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderBottomRightIconLightClassic,
    "regular": BorderBottomRightIconRegularClassic,
    "solid": BorderBottomRightIconSolidClassic,
    "thin": BorderBottomRightIconThinClassic,
  },
  "duotone": {
    "default": BorderBottomRightIconDefaultDuotone,
    "light": BorderBottomRightIconLightDuotone,
    "regular": BorderBottomRightIconRegularDuotone,
    "thin": BorderBottomRightIconThinDuotone,
  },
  "sharp": {
    "light": BorderBottomRightIconLightSharp,
    "regular": BorderBottomRightIconRegularSharp,
    "solid": BorderBottomRightIconSolidSharp,
    "thin": BorderBottomRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderBottomRightIconLightSharpDuotone,
    "regular": BorderBottomRightIconRegularSharpDuotone,
    "solid": BorderBottomRightIconSolidSharpDuotone,
    "thin": BorderBottomRightIconThinSharpDuotone,
  },
};

export const BorderBottomRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
