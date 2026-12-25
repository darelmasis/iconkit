import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GeminiIconLight as GeminiIconLightClassic, GeminiIconRegular as GeminiIconRegularClassic, GeminiIconSolid as GeminiIconSolidClassic, GeminiIconThin as GeminiIconThinClassic } from "../static/classic/g.js";
import { GeminiIconLight as GeminiIconLightDuotone, GeminiIconRegular as GeminiIconRegularDuotone, GeminiIconThin as GeminiIconThinDuotone } from "../static/duotone/g.js";
import { GeminiIconLight as GeminiIconLightSharp, GeminiIconRegular as GeminiIconRegularSharp, GeminiIconSolid as GeminiIconSolidSharp, GeminiIconThin as GeminiIconThinSharp } from "../static/sharp/g.js";
import { GeminiIconLight as GeminiIconLightSharpDuotone, GeminiIconRegular as GeminiIconRegularSharpDuotone, GeminiIconThin as GeminiIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GeminiIconLightClassic,
    "regular": GeminiIconRegularClassic,
    "solid": GeminiIconSolidClassic,
    "thin": GeminiIconThinClassic,
  },
  "duotone": {
    "light": GeminiIconLightDuotone,
    "regular": GeminiIconRegularDuotone,
    "thin": GeminiIconThinDuotone,
  },
  "sharp": {
    "light": GeminiIconLightSharp,
    "regular": GeminiIconRegularSharp,
    "solid": GeminiIconSolidSharp,
    "thin": GeminiIconThinSharp,
  },
  "sharp-duotone": {
    "light": GeminiIconLightSharpDuotone,
    "regular": GeminiIconRegularSharpDuotone,
    "thin": GeminiIconThinSharpDuotone,
  },
};

export const GeminiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
