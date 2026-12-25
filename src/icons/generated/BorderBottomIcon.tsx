import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderBottomIconLight as BorderBottomIconLightClassic, BorderBottomIconRegular as BorderBottomIconRegularClassic, BorderBottomIconSolid as BorderBottomIconSolidClassic, BorderBottomIconThin as BorderBottomIconThinClassic } from "../static/classic/b.js";
import { BorderBottomIconDefault as BorderBottomIconDefaultDuotone, BorderBottomIconLight as BorderBottomIconLightDuotone, BorderBottomIconRegular as BorderBottomIconRegularDuotone, BorderBottomIconThin as BorderBottomIconThinDuotone } from "../static/duotone/b.js";
import { BorderBottomIconLight as BorderBottomIconLightSharp, BorderBottomIconRegular as BorderBottomIconRegularSharp, BorderBottomIconSolid as BorderBottomIconSolidSharp, BorderBottomIconThin as BorderBottomIconThinSharp } from "../static/sharp/b.js";
import { BorderBottomIconLight as BorderBottomIconLightSharpDuotone, BorderBottomIconRegular as BorderBottomIconRegularSharpDuotone, BorderBottomIconSolid as BorderBottomIconSolidSharpDuotone, BorderBottomIconThin as BorderBottomIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderBottomIconLightClassic,
    "regular": BorderBottomIconRegularClassic,
    "solid": BorderBottomIconSolidClassic,
    "thin": BorderBottomIconThinClassic,
  },
  "duotone": {
    "default": BorderBottomIconDefaultDuotone,
    "light": BorderBottomIconLightDuotone,
    "regular": BorderBottomIconRegularDuotone,
    "thin": BorderBottomIconThinDuotone,
  },
  "sharp": {
    "light": BorderBottomIconLightSharp,
    "regular": BorderBottomIconRegularSharp,
    "solid": BorderBottomIconSolidSharp,
    "thin": BorderBottomIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderBottomIconLightSharpDuotone,
    "regular": BorderBottomIconRegularSharpDuotone,
    "solid": BorderBottomIconSolidSharpDuotone,
    "thin": BorderBottomIconThinSharpDuotone,
  },
};

export const BorderBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
