import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeaderIconLight as HeaderIconLightClassic, HeaderIconRegular as HeaderIconRegularClassic, HeaderIconSolid as HeaderIconSolidClassic, HeaderIconThin as HeaderIconThinClassic } from "../static/classic/h.js";
import { HeaderIconLight as HeaderIconLightDuotone, HeaderIconRegular as HeaderIconRegularDuotone, HeaderIconThin as HeaderIconThinDuotone } from "../static/duotone/h.js";
import { HeaderIconLight as HeaderIconLightSharp, HeaderIconRegular as HeaderIconRegularSharp, HeaderIconSolid as HeaderIconSolidSharp, HeaderIconThin as HeaderIconThinSharp } from "../static/sharp/h.js";
import { HeaderIconLight as HeaderIconLightSharpDuotone, HeaderIconRegular as HeaderIconRegularSharpDuotone, HeaderIconThin as HeaderIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeaderIconLightClassic,
    "regular": HeaderIconRegularClassic,
    "solid": HeaderIconSolidClassic,
    "thin": HeaderIconThinClassic,
  },
  "duotone": {
    "light": HeaderIconLightDuotone,
    "regular": HeaderIconRegularDuotone,
    "thin": HeaderIconThinDuotone,
  },
  "sharp": {
    "light": HeaderIconLightSharp,
    "regular": HeaderIconRegularSharp,
    "solid": HeaderIconSolidSharp,
    "thin": HeaderIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeaderIconLightSharpDuotone,
    "regular": HeaderIconRegularSharpDuotone,
    "thin": HeaderIconThinSharpDuotone,
  },
};

export const HeaderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
