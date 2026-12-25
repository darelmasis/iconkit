import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderNoneIconLight as BorderNoneIconLightClassic, BorderNoneIconRegular as BorderNoneIconRegularClassic, BorderNoneIconSolid as BorderNoneIconSolidClassic, BorderNoneIconThin as BorderNoneIconThinClassic } from "../static/classic/b.js";
import { BorderNoneIconLight as BorderNoneIconLightDuotone, BorderNoneIconRegular as BorderNoneIconRegularDuotone, BorderNoneIconThin as BorderNoneIconThinDuotone } from "../static/duotone/b.js";
import { BorderNoneIconLight as BorderNoneIconLightSharp, BorderNoneIconRegular as BorderNoneIconRegularSharp, BorderNoneIconSolid as BorderNoneIconSolidSharp, BorderNoneIconThin as BorderNoneIconThinSharp } from "../static/sharp/b.js";
import { BorderNoneIconLight as BorderNoneIconLightSharpDuotone, BorderNoneIconRegular as BorderNoneIconRegularSharpDuotone, BorderNoneIconThin as BorderNoneIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderNoneIconLightClassic,
    "regular": BorderNoneIconRegularClassic,
    "solid": BorderNoneIconSolidClassic,
    "thin": BorderNoneIconThinClassic,
  },
  "duotone": {
    "light": BorderNoneIconLightDuotone,
    "regular": BorderNoneIconRegularDuotone,
    "thin": BorderNoneIconThinDuotone,
  },
  "sharp": {
    "light": BorderNoneIconLightSharp,
    "regular": BorderNoneIconRegularSharp,
    "solid": BorderNoneIconSolidSharp,
    "thin": BorderNoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderNoneIconLightSharpDuotone,
    "regular": BorderNoneIconRegularSharpDuotone,
    "thin": BorderNoneIconThinSharpDuotone,
  },
};

export const BorderNoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
