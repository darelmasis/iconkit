import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleExclamationCheckIconLight as CircleExclamationCheckIconLightClassic, CircleExclamationCheckIconRegular as CircleExclamationCheckIconRegularClassic, CircleExclamationCheckIconSolid as CircleExclamationCheckIconSolidClassic, CircleExclamationCheckIconThin as CircleExclamationCheckIconThinClassic } from "../static/classic/c.js";
import { CircleExclamationCheckIconDefault as CircleExclamationCheckIconDefaultDuotone, CircleExclamationCheckIconLight as CircleExclamationCheckIconLightDuotone, CircleExclamationCheckIconRegular as CircleExclamationCheckIconRegularDuotone, CircleExclamationCheckIconThin as CircleExclamationCheckIconThinDuotone } from "../static/duotone/c.js";
import { CircleExclamationCheckIconLight as CircleExclamationCheckIconLightSharp, CircleExclamationCheckIconRegular as CircleExclamationCheckIconRegularSharp, CircleExclamationCheckIconSolid as CircleExclamationCheckIconSolidSharp, CircleExclamationCheckIconThin as CircleExclamationCheckIconThinSharp } from "../static/sharp/c.js";
import { CircleExclamationCheckIconLight as CircleExclamationCheckIconLightSharpDuotone, CircleExclamationCheckIconRegular as CircleExclamationCheckIconRegularSharpDuotone, CircleExclamationCheckIconSolid as CircleExclamationCheckIconSolidSharpDuotone, CircleExclamationCheckIconThin as CircleExclamationCheckIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleExclamationCheckIconLightClassic,
    "regular": CircleExclamationCheckIconRegularClassic,
    "solid": CircleExclamationCheckIconSolidClassic,
    "thin": CircleExclamationCheckIconThinClassic,
  },
  "duotone": {
    "default": CircleExclamationCheckIconDefaultDuotone,
    "light": CircleExclamationCheckIconLightDuotone,
    "regular": CircleExclamationCheckIconRegularDuotone,
    "thin": CircleExclamationCheckIconThinDuotone,
  },
  "sharp": {
    "light": CircleExclamationCheckIconLightSharp,
    "regular": CircleExclamationCheckIconRegularSharp,
    "solid": CircleExclamationCheckIconSolidSharp,
    "thin": CircleExclamationCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleExclamationCheckIconLightSharpDuotone,
    "regular": CircleExclamationCheckIconRegularSharpDuotone,
    "solid": CircleExclamationCheckIconSolidSharpDuotone,
    "thin": CircleExclamationCheckIconThinSharpDuotone,
  },
};

export const CircleExclamationCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
