import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderRightIconLight as BorderRightIconLightClassic, BorderRightIconRegular as BorderRightIconRegularClassic, BorderRightIconSolid as BorderRightIconSolidClassic, BorderRightIconThin as BorderRightIconThinClassic } from "../static/classic/b.js";
import { BorderRightIconDefault as BorderRightIconDefaultDuotone, BorderRightIconLight as BorderRightIconLightDuotone, BorderRightIconRegular as BorderRightIconRegularDuotone, BorderRightIconThin as BorderRightIconThinDuotone } from "../static/duotone/b.js";
import { BorderRightIconLight as BorderRightIconLightSharp, BorderRightIconRegular as BorderRightIconRegularSharp, BorderRightIconSolid as BorderRightIconSolidSharp, BorderRightIconThin as BorderRightIconThinSharp } from "../static/sharp/b.js";
import { BorderRightIconLight as BorderRightIconLightSharpDuotone, BorderRightIconRegular as BorderRightIconRegularSharpDuotone, BorderRightIconSolid as BorderRightIconSolidSharpDuotone, BorderRightIconThin as BorderRightIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderRightIconLightClassic,
    "regular": BorderRightIconRegularClassic,
    "solid": BorderRightIconSolidClassic,
    "thin": BorderRightIconThinClassic,
  },
  "duotone": {
    "default": BorderRightIconDefaultDuotone,
    "light": BorderRightIconLightDuotone,
    "regular": BorderRightIconRegularDuotone,
    "thin": BorderRightIconThinDuotone,
  },
  "sharp": {
    "light": BorderRightIconLightSharp,
    "regular": BorderRightIconRegularSharp,
    "solid": BorderRightIconSolidSharp,
    "thin": BorderRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderRightIconLightSharpDuotone,
    "regular": BorderRightIconRegularSharpDuotone,
    "solid": BorderRightIconSolidSharpDuotone,
    "thin": BorderRightIconThinSharpDuotone,
  },
};

export const BorderRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
