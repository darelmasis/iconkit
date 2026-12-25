import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleGuaraniIconLight as CircleGuaraniIconLightClassic, CircleGuaraniIconRegular as CircleGuaraniIconRegularClassic, CircleGuaraniIconSolid as CircleGuaraniIconSolidClassic, CircleGuaraniIconThin as CircleGuaraniIconThinClassic } from "../static/classic/c.js";
import { CircleGuaraniIconDefault as CircleGuaraniIconDefaultDuotone, CircleGuaraniIconLight as CircleGuaraniIconLightDuotone, CircleGuaraniIconRegular as CircleGuaraniIconRegularDuotone, CircleGuaraniIconThin as CircleGuaraniIconThinDuotone } from "../static/duotone/c.js";
import { CircleGuaraniIconLight as CircleGuaraniIconLightSharp, CircleGuaraniIconRegular as CircleGuaraniIconRegularSharp, CircleGuaraniIconSolid as CircleGuaraniIconSolidSharp, CircleGuaraniIconThin as CircleGuaraniIconThinSharp } from "../static/sharp/c.js";
import { CircleGuaraniIconLight as CircleGuaraniIconLightSharpDuotone, CircleGuaraniIconRegular as CircleGuaraniIconRegularSharpDuotone, CircleGuaraniIconSolid as CircleGuaraniIconSolidSharpDuotone, CircleGuaraniIconThin as CircleGuaraniIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleGuaraniIconLightClassic,
    "regular": CircleGuaraniIconRegularClassic,
    "solid": CircleGuaraniIconSolidClassic,
    "thin": CircleGuaraniIconThinClassic,
  },
  "duotone": {
    "default": CircleGuaraniIconDefaultDuotone,
    "light": CircleGuaraniIconLightDuotone,
    "regular": CircleGuaraniIconRegularDuotone,
    "thin": CircleGuaraniIconThinDuotone,
  },
  "sharp": {
    "light": CircleGuaraniIconLightSharp,
    "regular": CircleGuaraniIconRegularSharp,
    "solid": CircleGuaraniIconSolidSharp,
    "thin": CircleGuaraniIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleGuaraniIconLightSharpDuotone,
    "regular": CircleGuaraniIconRegularSharpDuotone,
    "solid": CircleGuaraniIconSolidSharpDuotone,
    "thin": CircleGuaraniIconThinSharpDuotone,
  },
};

export const CircleGuaraniIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
