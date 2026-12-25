import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RabbitFastIconLight as RabbitFastIconLightClassic, RabbitFastIconRegular as RabbitFastIconRegularClassic, RabbitFastIconSolid as RabbitFastIconSolidClassic, RabbitFastIconThin as RabbitFastIconThinClassic } from "../static/classic/r.js";
import { RabbitFastIconDefault as RabbitFastIconDefaultDuotone, RabbitFastIconLight as RabbitFastIconLightDuotone, RabbitFastIconRegular as RabbitFastIconRegularDuotone, RabbitFastIconThin as RabbitFastIconThinDuotone } from "../static/duotone/r.js";
import { RabbitFastIconLight as RabbitFastIconLightSharp, RabbitFastIconRegular as RabbitFastIconRegularSharp, RabbitFastIconSolid as RabbitFastIconSolidSharp, RabbitFastIconThin as RabbitFastIconThinSharp } from "../static/sharp/r.js";
import { RabbitFastIconLight as RabbitFastIconLightSharpDuotone, RabbitFastIconRegular as RabbitFastIconRegularSharpDuotone, RabbitFastIconSolid as RabbitFastIconSolidSharpDuotone, RabbitFastIconThin as RabbitFastIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RabbitFastIconLightClassic,
    "regular": RabbitFastIconRegularClassic,
    "solid": RabbitFastIconSolidClassic,
    "thin": RabbitFastIconThinClassic,
  },
  "duotone": {
    "default": RabbitFastIconDefaultDuotone,
    "light": RabbitFastIconLightDuotone,
    "regular": RabbitFastIconRegularDuotone,
    "thin": RabbitFastIconThinDuotone,
  },
  "sharp": {
    "light": RabbitFastIconLightSharp,
    "regular": RabbitFastIconRegularSharp,
    "solid": RabbitFastIconSolidSharp,
    "thin": RabbitFastIconThinSharp,
  },
  "sharp-duotone": {
    "light": RabbitFastIconLightSharpDuotone,
    "regular": RabbitFastIconRegularSharpDuotone,
    "solid": RabbitFastIconSolidSharpDuotone,
    "thin": RabbitFastIconThinSharpDuotone,
  },
};

export const RabbitFastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
